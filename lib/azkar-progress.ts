export type DayProgress = { date: string; counts: Record<string, number>; seconds: number };

/** Only today's progress is kept: one object holding every azkar set, replaced when the date changes. */
const PROGRESS_KEY = "azkar-progress";

type StoredProgress = { date: string; sets: Record<string, Omit<DayProgress, "date">> };

export function localDateKey(d = new Date()): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${String(d.getDate()).padStart(2, "0")}`;
}

function readToday(): StoredProgress {
  const date = localDateKey();
  try {
    const stored = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null") as StoredProgress | null;
    if (stored?.date === date && stored.sets) return stored;
  } catch {
    // unreadable storage counts as no progress
  }
  return { date, sets: {} };
}

export function loadProgress(setId: string): DayProgress {
  const { date, sets } = readToday();
  return { date, counts: sets[setId]?.counts ?? {}, seconds: sets[setId]?.seconds ?? 0 };
}

export function saveProgress(setId: string, { counts, seconds }: DayProgress): void {
  const today = readToday();
  today.sets[setId] = { counts, seconds };
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(today));
  } catch {
    // ignore storage errors
  }
}
