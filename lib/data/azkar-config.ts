import type { AzkarPeriod } from "@/lib/azkar";
import { EVENING_ADHKAR, EVENING_ADHKAR_INTRO } from "@/lib/data/evening-azkar";
import { MORNING_ADHKAR, MORNING_ADHKAR_INTRO } from "@/lib/data/morning-azkar";

export type AzkarPeriodConfig = {
  period: AzkarPeriod;
  title: string;
  intro: string;
  label: string;
  completeLabel: string;
  signInMessage: string;
  accentText: string;
  accentBorder: string;
  accentBg: string;
  accentMuted: string;
  progressFrom: string;
  progressTo: string;
  headerIcon: "sun" | "moon";
};

export const AZKAR_PERIOD_CONFIG: Record<AzkarPeriod, AzkarPeriodConfig> = {
  morning: {
    period: "morning",
    title: "Morning Adhkar",
    intro: MORNING_ADHKAR_INTRO,
    label: "Azkar · Morning",
    completeLabel: "Morning Azkar complete",
    signInMessage: "Sign in to track your morning adhkār.",
    accentText: "text-neutral-300",
    accentBorder: "border-neutral-400/35",
    accentBg: "bg-neutral-400/5",
    accentMuted: "text-neutral-400",
    progressFrom: "from-neutral-400",
    progressTo: "to-white",
    headerIcon: "sun",
  },
  evening: {
    period: "evening",
    title: "Evening Adhkar",
    intro: EVENING_ADHKAR_INTRO,
    label: "Azkar · Evening",
    completeLabel: "Evening Azkar complete",
    signInMessage: "Sign in to track your evening adhkār.",
    accentText: "text-neutral-300",
    accentBorder: "border-neutral-400/35",
    accentBg: "bg-neutral-400/5",
    accentMuted: "text-neutral-400",
    progressFrom: "from-neutral-400",
    progressTo: "to-white",
    headerIcon: "moon",
  },
};

export function getAdhkarForPeriod(period: AzkarPeriod) {
  return period === "morning" ? MORNING_ADHKAR : EVENING_ADHKAR;
}
