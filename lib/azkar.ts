export type AzkarPeriod = "morning" | "evening";

export type Namaz = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";
export type AfterNamaz = Namaz | "witr";

export type AzkarCollection = AzkarPeriod | "after-namaz" | "in-namaz";

export type AdhkarItem = {
  id: string;
  title: string;
  arabic: string;
  repeatCount: number;
  translation: string;
  virtue: string;
};

export type AzkarProgressSummary = {
  total: number;
  read: number;
  complete: boolean;
};

export function getAdhkarCount(counts: Record<string, number>, item: AdhkarItem): number {
  const raw = counts[item.id];
  if (typeof raw !== "number" || raw <= 0) return 0;
  return Math.min(Math.floor(raw), item.repeatCount);
}

export function computeAzkarProgress(
  counts: Record<string, number>,
  items: AdhkarItem[]
): AzkarProgressSummary {
  const total = items.reduce((sum, item) => sum + item.repeatCount, 0);
  const read = items.reduce((sum, item) => sum + getAdhkarCount(counts, item), 0);
  return { total, read, complete: items.length > 0 && read === total };
}
