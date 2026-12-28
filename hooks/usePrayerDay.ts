"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getPrayerTimes, getTypicalTimes, type PrayerLocation } from "@/lib/prayer-times";

const LOCATION_KEY = "azkar-location";
const LOCATION_EVENT = "azkar-location-change";

function readLocation(): PrayerLocation | null {
  try {
    return JSON.parse(localStorage.getItem(LOCATION_KEY) || "null");
  } catch {
    return null;
  }
}

/** The user's clock and the day's prayer times. `times` are only typical ones until `location` is set. */
export function usePrayerDay() {
  const [now, setNow] = useState<Date | null>(null);
  const [location, setLocation] = useState<PrayerLocation | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const onLocation = (event: Event) => setLocation((event as CustomEvent<PrayerLocation>).detail);
    tick();
    setLocation(readLocation());
    const id = setInterval(tick, 60_000);
    window.addEventListener(LOCATION_EVENT, onLocation);
    return () => {
      clearInterval(id);
      window.removeEventListener(LOCATION_EVENT, onLocation);
    };
  }, []);

  const saveLocation = useCallback((next: PrayerLocation) => {
    try {
      localStorage.setItem(LOCATION_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(LOCATION_EVENT, { detail: next }));
  }, []);

  const times = useMemo(
    () => (now ? (location ? getPrayerTimes(location, now) : getTypicalTimes(now)) : null),
    [now, location]
  );

  return { now, location, times, saveLocation };
}
