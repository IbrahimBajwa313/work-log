import { NextRequest, NextResponse } from "next/server";
import { sendNotification, WebPushError } from "web-push";
import { getAzkarReminders } from "@/lib/azkar-reminders";
import { connectMongoDb, defaultDbName } from "@/lib/mongodb";
import { getNextReminder } from "@/lib/prayer-times";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** After an outage, skip reminders whose time has long passed. */
const MAX_LATE_MS = 60 * 60_000;
// shortcut: at most 1000 reminders per call, page through the rest when more fall due at once.
const MAX_PER_RUN = 1000;
const CONCURRENCY = 50;

const MESSAGES = {
  morning: {
    title: "Morning azkar",
    body: "Fajr has passed. Read your morning azkar before sunrise.",
    url: "/morning-azkar",
  },
  evening: {
    title: "Evening azkar",
    body: "Asr has passed. Read your evening azkar before Maghrib.",
    url: "/evening-azkar",
  },
};

/** Called every few minutes by a scheduler. */
export async function GET(request: NextRequest) {
  const { CRON_SECRET, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env;
  if (!CRON_SECRET || request.headers.get("authorization") !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !VAPID_SUBJECT) {
    return NextResponse.json({ error: "Push is not configured" }, { status: 500 });
  }

  try {
    const client = await connectMongoDb();
    if (client instanceof NextResponse) return client;
    const reminders = await getAzkarReminders(client.db(defaultDbName));
    const now = new Date();
    const due = await reminders
      .find({ nextAt: { $lte: now } })
      .sort({ nextAt: 1 })
      .limit(MAX_PER_RUN)
      .toArray();

    const counts = { sent: 0, skipped: 0, removed: 0, failed: 0 };
    const sendOne = async (doc: (typeof due)[number]) => {
      // Move to the next reminder first, so overlapping runs never send twice.
      const next = getNextReminder(doc, now);
      const claim = await reminders.updateOne(
        { _id: doc._id, nextAt: doc.nextAt },
        { $set: { period: next.period, nextAt: next.at } }
      );
      if (!claim.modifiedCount || now.getTime() - doc.nextAt.getTime() > MAX_LATE_MS) {
        counts.skipped += 1;
        return;
      }
      try {
        await sendNotification(
          { endpoint: doc.endpoint, keys: doc.keys },
          JSON.stringify(MESSAGES[doc.period]),
          {
            TTL: MAX_LATE_MS / 1000,
            urgency: "high",
            timeout: 10_000,
            vapidDetails: {
              subject: VAPID_SUBJECT,
              publicKey: VAPID_PUBLIC_KEY,
              privateKey: VAPID_PRIVATE_KEY,
            },
          }
        );
        counts.sent += 1;
      } catch (error) {
        const status = error instanceof WebPushError ? error.statusCode : 0;
        if (status === 404 || status === 410) {
          await reminders.deleteOne({ _id: doc._id });
          counts.removed += 1;
        } else {
          console.error("Reminder push failed:", status || error);
          counts.failed += 1;
        }
      }
    };

    for (let i = 0; i < due.length; i += CONCURRENCY) {
      const results = await Promise.allSettled(due.slice(i, i + CONCURRENCY).map(sendOne));
      for (const result of results) {
        if (result.status === "rejected") {
          console.error("Reminder failed:", result.reason);
          counts.failed += 1;
        }
      }
    }
    return NextResponse.json(counts);
  } catch (error) {
    console.error("Send reminders error:", error);
    return NextResponse.json({ error: "Could not send reminders" }, { status: 500 });
  }
}
