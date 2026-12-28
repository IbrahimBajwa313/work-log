import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAzkarReminders } from "@/lib/azkar-reminders";
import { connectMongoDb, defaultDbName } from "@/lib/mongodb";
import { getNextReminder } from "@/lib/prayer-times";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/** The server posts to these URLs, so only real browser push services are accepted. */
const PUSH_HOSTS =
  /^(fcm\.googleapis\.com|([\w-]+\.)*push\.services\.mozilla\.com|([\w-]+\.)*notify\.windows\.com|([\w-]+\.)*push\.apple\.com)$/;

const endpointSchema = z
  .string()
  .url()
  .max(1000)
  .refine((value) => {
    const url = new URL(value);
    return url.protocol === "https:" && !url.port && PUSH_HOSTS.test(url.hostname);
  }, "Unknown push service");

const saveSchema = z.object({
  subscription: z.object({
    endpoint: endpointSchema,
    keys: z.object({
      p256dh: z.string().min(1).max(200),
      auth: z.string().min(1).max(100),
    }),
  }),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  hanafi: z.boolean(),
});

const deleteSchema = z.object({ endpoint: endpointSchema });

/** Public VAPID key the browser needs to subscribe; null when push is not configured. */
export async function GET() {
  return NextResponse.json({ publicKey: process.env.VAPID_PUBLIC_KEY || null });
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`reminders:ip:${ip}`, 30, 900_000).ok) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }
  const parsed = saveSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  try {
    const client = await connectMongoDb();
    if (client instanceof NextResponse) return client;
    const { subscription, ...location } = parsed.data;
    const { period, at } = getNextReminder(location, new Date());
    const reminders = await getAzkarReminders(client.db(defaultDbName));
    await reminders.updateOne(
      { endpoint: subscription.endpoint },
      { $set: { keys: subscription.keys, ...location, period, nextAt: at } },
      { upsert: true }
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Save reminder error:", error);
    return NextResponse.json({ error: "Could not save reminder" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const parsed = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  try {
    const client = await connectMongoDb();
    if (client instanceof NextResponse) return client;
    const reminders = await getAzkarReminders(client.db(defaultDbName));
    await reminders.deleteOne({ endpoint: parsed.data.endpoint });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete reminder error:", error);
    return NextResponse.json({ error: "Could not remove reminder" }, { status: 500 });
  }
}
