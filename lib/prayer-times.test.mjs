import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getCurrentNamaz,
  getNextReminder,
  getPrayerTimes,
  getSky,
  getTypicalTimes,
  REMINDER_DELAY_MS,
} from "./prayer-times.ts";

const lahore = { lat: 31.55, lng: 74.34, hanafi: false };
const at = (iso) => new Date(iso);

test("Lahore times land in the expected local hours", () => {
  const t = getPrayerTimes(lahore, new Date(2026, 11, 28));
  // Lahore is UTC+5: Fajr ~05:35, Asr ~14:45, Maghrib ~17:10.
  assert.ok(t.fajr > at("2026-12-28T00:15Z") && t.fajr < at("2026-12-28T00:55Z"));
  assert.ok(t.asr > at("2026-12-28T09:20Z") && t.asr < at("2026-12-28T10:05Z"));
  assert.ok(t.maghrib > at("2026-12-28T11:55Z") && t.maghrib < at("2026-12-28T12:25Z"));
  assert.ok(getPrayerTimes({ ...lahore, hanafi: true }, new Date(2026, 11, 28)).asr > t.asr);
});

test("reminders alternate morning and evening and always move forward", () => {
  for (const location of [
    lahore,
    { lat: 40.71, lng: -74, hanafi: false },
    { lat: -36.85, lng: 174.76, hanafi: true },
    { lat: 69.65, lng: 18.96, hanafi: false },
  ]) {
    let previous = getNextReminder(location, at("2026-06-01T00:00Z"));
    for (let i = 0; i < 800; i++) {
      const next = getNextReminder(location, previous.at);
      const hours = (next.at - previous.at) / 3_600_000;
      // Above the polar circle the order can repeat on the days the sun disappears or returns.
      if (Math.abs(location.lat) < 66) assert.notEqual(next.period, previous.period);
      assert.ok(hours > 0 && hours < (Math.abs(location.lat) < 66 ? 24 : 25), `${location.lat}: ${hours}h`);
      previous = next;
    }
  }
});

test("the reminder comes after the prayer has started", () => {
  const { fajr } = getPrayerTimes(lahore, new Date(2026, 11, 28));
  const next = getNextReminder(lahore, new Date(fajr.getTime() - 60_000));
  assert.equal(next.period, "morning");
  assert.equal(next.at.getTime(), fajr.getTime() + REMINDER_DELAY_MS);
});

test("the sky follows the prayer times", () => {
  const t = getPrayerTimes(lahore, new Date(2026, 11, 28));
  const noon = new Date((Number(t.sunrise) + Number(t.maghrib)) / 2);

  assert.deepEqual(getSky(t, t.sunrise), { isMorning: true, glow: 1, day: 0 });
  assert.deepEqual(getSky(t, t.maghrib), { isMorning: false, glow: 1, day: 1 });
  for (const dark of [t.fajr, noon, t.asr, t.isha]) assert.equal(getSky(t, dark).glow, 0);

  // Outside its window, each azkar page shows the sun just above the horizon.
  const morning = getSky(t, noon, "morning");
  const evening = getSky(t, noon, "evening");
  assert.ok(morning.isMorning && morning.glow > 0.5 && morning.day > 0 && morning.day < 0.1);
  assert.ok(!evening.isMorning && evening.glow > 0.5 && evening.day > 0.9 && evening.day < 1);
  // Inside it, the page shows the real sky.
  assert.deepEqual(getSky(t, t.sunrise, "morning"), getSky(t, t.sunrise));
});

test("the current namaz is the last one whose time began", () => {
  const at = (hour) => new Date(2026, 11, 28, hour);
  const times = getTypicalTimes(at(0));
  const expected = { 2: "isha", 6: "fajr", 11: "fajr", 13: "dhuhr", 16: "asr", 18: "maghrib", 22: "isha" };
  for (const [hour, namaz] of Object.entries(expected)) {
    assert.equal(getCurrentNamaz(times, at(Number(hour))), namaz, `${hour}:00`);
  }
});
