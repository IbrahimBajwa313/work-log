import type { Db } from "mongodb";
import type { AzkarPeriod } from "@/lib/azkar";
import type { PrayerLocation } from "@/lib/prayer-times";

export const azkarRemindersCollection = "azkarReminders";

export type AzkarReminderDoc = PrayerLocation & {
  endpoint: string;
  keys: { p256dh: string; auth: string };
  period: AzkarPeriod;
  nextAt: Date;
};

let indexesEnsured = false;

export async function getAzkarReminders(db: Db) {
  const collection = db.collection<AzkarReminderDoc>(azkarRemindersCollection);
  if (!indexesEnsured) {
    await collection.createIndex({ endpoint: 1 }, { unique: true });
    await collection.createIndex({ nextAt: 1 });
    indexesEnsured = true;
  }
  return collection;
}
