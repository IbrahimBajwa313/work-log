import type { AzkarCollection } from "@/lib/azkar";
import { EVENING_ADHKAR_INTRO } from "@/lib/data/evening-azkar";
import { MORNING_ADHKAR_INTRO } from "@/lib/data/morning-azkar";
import { AFTER_NAMAZ_ADHKAR_INTRO, IN_NAMAZ_ADHKAR_INTRO } from "@/lib/data/namaz-azkar";

const ACCENT = {
  accentText: "text-neutral-300",
  accentBorder: "border-neutral-400/35",
  accentBg: "bg-neutral-400/5",
  accentMuted: "text-neutral-400",
  progressFrom: "from-neutral-400",
  progressTo: "to-white",
};

export type AzkarConfig = typeof ACCENT & {
  title: string;
  intro: string;
  label: string;
  /** Shown at the end of the list, as in "the end of the morning adhkār". */
  name: string;
  completeLabel: string;
};

export const AZKAR_CONFIG: Record<AzkarCollection, AzkarConfig> = {
  morning: {
    ...ACCENT,
    title: "Morning Adhkar",
    intro: MORNING_ADHKAR_INTRO,
    label: "Azkar · Morning",
    name: "morning",
    completeLabel: "Morning Azkar complete",
  },
  evening: {
    ...ACCENT,
    title: "Evening Adhkar",
    intro: EVENING_ADHKAR_INTRO,
    label: "Azkar · Evening",
    name: "evening",
    completeLabel: "Evening Azkar complete",
  },
  "after-namaz": {
    ...ACCENT,
    title: "Adhkar After Namaz",
    intro: AFTER_NAMAZ_ADHKAR_INTRO,
    label: "Azkar · After namaz",
    name: "after-namaz",
    completeLabel: "Azkar after namaz complete",
  },
  "in-namaz": {
    ...ACCENT,
    title: "Adhkar of Namaz",
    intro: IN_NAMAZ_ADHKAR_INTRO,
    label: "Azkar · In namaz",
    name: "namaz",
    completeLabel: "",
  },
};
