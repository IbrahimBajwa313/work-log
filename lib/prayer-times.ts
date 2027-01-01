import {
  CalculationMethod,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PolarCircleResolution,
  PrayerTimes,
} from "adhan";
import type { AzkarPeriod, Namaz } from "@/lib/azkar";

export type PrayerLocation = { lat: number; lng: number; hanafi: boolean };

/** Leaves time to pray before the reminder arrives. */
export const REMINDER_DELAY_MS = 30 * 60_000;

/** `date` picks the calendar day; the returned times are absolute instants. */
export function getPrayerTimes({ lat, lng, hanafi }: PrayerLocation, date: Date): PrayerTimes {
  const coordinates = new Coordinates(lat, lng);
  const params = CalculationMethod.MuslimWorldLeague();
  params.madhab = hanafi ? Madhab.Hanafi : Madhab.Shafi;
  params.highLatitudeRule = HighLatitudeRule.recommended(coordinates);
  params.polarCircleResolution = PolarCircleResolution.AqrabYaum;
  return new PrayerTimes(coordinates, date, params);
}

export function getNextReminder(
  location: PrayerLocation,
  after: Date
): { period: AzkarPeriod; at: Date } {
  // The server's calendar day can be one off from the user's, so check both sides.
  const candidates = [-1, 0, 1, 2].flatMap((offset) => {
    const day = new Date(after);
    day.setDate(day.getDate() + offset);
    const { fajr, asr } = getPrayerTimes(location, day);
    return [
      { period: "morning" as const, at: new Date(fajr.getTime() + REMINDER_DELAY_MS) },
      { period: "evening" as const, at: new Date(asr.getTime() + REMINDER_DELAY_MS) },
    ];
  });
  const next = candidates
    .filter(({ at }) => at > after)
    .sort((a, b) => a.at.getTime() - b.at.getTime())[0];
  if (!next) throw new Error("No prayer times for this location");
  return next;
}

export type DayTimes = Pick<PrayerTimes, "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha">;

/** Rough clock times for when the location is unknown. Never show these as prayer times. */
export function getTypicalTimes(date: Date): DayTimes {
  const at = (hour: number, minute = 0) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
  return {
    fajr: at(5),
    sunrise: at(6, 30),
    dhuhr: at(12, 30),
    asr: at(15),
    maghrib: at(18),
    isha: at(19, 30),
  };
}

/** The prayer whose time began last. Before Fajr that is still Isha. */
export function getCurrentNamaz(times: DayTimes, now: Date): Namaz {
  const started = (["isha", "maghrib", "asr", "dhuhr", "fajr"] as const).find(
    (namaz) => now >= times[namaz]
  );
  return started ?? "isha";
}

const ramp = (at: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (at - from) / (to - from)));

/**
 * What the sky looks like at `now`: `glow` is the sunrise or sunset colour (0 to 1),
 * `day` runs from 0 at sunrise to 1 at Maghrib and goes outside that range at night.
 *
 * With `period`, a time outside that azkar's window shows its sunrise or sunset instead.
 */
export function getSky(times: DayTimes, now: Date, period?: AzkarPeriod) {
  const [fajr, sunrise, asr, maghrib, isha] = [
    times.fajr,
    times.sunrise,
    times.asr,
    times.maghrib,
    times.isha,
  ].map(Number);
  // The colour takes as long to fade after sunrise as it took to build up from Fajr.
  const morningEnd = sunrise + (sunrise - fajr);

  let at = now.getTime();
  if (period === "morning" && (at < fajr || at > morningEnd)) {
    at = sunrise + (morningEnd - sunrise) / 4;
  }
  if (period === "evening" && (at < asr || at > isha)) {
    at = maghrib - (maghrib - asr) / 6;
  }

  const isMorning = at < (sunrise + maghrib) / 2;
  const glow = isMorning
    ? Math.min(ramp(at, fajr, sunrise), 1 - ramp(at, sunrise, morningEnd))
    : Math.min(ramp(at, asr, maghrib), 1 - ramp(at, maghrib, isha));
  return { isMorning, glow, day: (at - sunrise) / (maghrib - sunrise) };
}
