import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectMongoDb, defaultDbName } from "@/lib/mongodb";
import { rateLimit } from "@/lib/rate-limit";

const feedbackSchema = z.object({ message: z.string().trim().min(1).max(2000) });

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`feedback:ip:${ip}`, 5, 900_000).ok) {
    return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });
  }
  const parsed = feedbackSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Write a message of up to 2000 characters." }, { status: 400 });
  }

  try {
    const client = await connectMongoDb();
    if (client instanceof NextResponse) return client;
    await client
      .db(defaultDbName)
      .collection("feedback")
      .insertOne({ message: parsed.data.message, createdAt: new Date() });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Save feedback error:", error);
    return NextResponse.json({ error: "Could not send your feedback" }, { status: 500 });
  }
}
