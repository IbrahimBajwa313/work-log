"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, BellOff, Loader2, MapPin, Moon, Sun } from "lucide-react";
import type { AzkarPeriod } from "@/lib/azkar";
import type { PrayerLocation } from "@/lib/prayer-times";
import { SkyScene } from "@/components/azkar/sky-scene";
import { useLang } from "@/hooks/useLang";
import { usePrayerDay } from "@/hooks/usePrayerDay";

const clock = (date: Date) =>
  date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

async function askForLocation(hanafi: boolean): Promise<PrayerLocation> {
  const position = await new Promise<GeolocationPosition>((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 15_000 })
  ).catch(() => {
    throw new Error("Allow location access so we can work out your Fajr and Asr times.");
  });
  // Two decimals is about 1 km: enough for prayer times without storing an exact address.
  const round = (n: number) => Math.round(n * 100) / 100;
  return { lat: round(position.coords.latitude), lng: round(position.coords.longitude), hanafi };
}

const canPush = () =>
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

async function currentSubscription() {
  if (!canPush()) return null;
  const registration = await navigator.serviceWorker.getRegistration();
  return (await registration?.pushManager.getSubscription()) ?? null;
}

async function saveReminder(subscription: PushSubscription, location: PrayerLocation) {
  const res = await fetch("/api/reminders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subscription, ...location }),
  });
  if (!res.ok) throw new Error("Could not save your reminder. Try again.");
}

async function subscribe(location: PrayerLocation) {
  const res = await fetch("/api/reminders");
  const { publicKey } = (await res.json()) as { publicKey: string | null };
  const registration = await navigator.serviceWorker.getRegistration();
  if (!publicKey || !registration) {
    throw new Error("Reminders are not available right now. Reload the page and try again.");
  }
  await navigator.serviceWorker.ready;
  // Browsers can wait forever when their push service is blocked or unreachable.
  const subscription = await Promise.race([
    registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: publicKey }),
    new Promise<never>((_, reject) =>
      setTimeout(
        () => reject(new Error("Could not reach your browser's notification service. Try again.")),
        20_000
      )
    ),
  ]);
  try {
    await saveReminder(subscription, location);
  } catch (error) {
    await subscription.unsubscribe();
    throw error;
  }
}

export function AzkarToday() {
  const { t } = useLang();
  const { now, location, times, saveLocation } = usePrayerDay();
  const [remindersOn, setRemindersOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    currentSubscription()
      .then((subscription) => setRemindersOn(Boolean(subscription)))
      .catch(() => {});
  }, []);

  const isEvening = Boolean(now && times && (now >= times.asr || now < times.fajr));
  const period: AzkarPeriod = isEvening ? "evening" : "morning";
  const PeriodIcon = isEvening ? Moon : Sun;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setMessage("");
    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const turnOn = () =>
    run(async () => {
      // Safari only shows the permission prompt directly after a tap, so ask first.
      const permission = canPush() ? await Notification.requestPermission() : null;
      const next = await askForLocation(location?.hanafi ?? false);
      saveLocation(next);
      if (permission === null) {
        throw new Error(
          "This browser can't receive reminders. On iPhone, tap Share, then Add to Home Screen, and open Azkar from there."
        );
      }
      if (permission !== "granted") {
        throw new Error("Notifications are blocked. Allow them for this site in your browser settings.");
      }
      await subscribe(next);
      setRemindersOn(true);
      setMessage("Reminders are on, 30 minutes after Fajr and Asr begin.");
    });

  const turnOff = () =>
    run(async () => {
      const subscription = await currentSubscription();
      if (subscription) {
        await subscription.unsubscribe();
        // If this request fails, the dead subscription is removed at the next send.
        await fetch("/api/reminders", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        }).catch(() => {});
      }
      setRemindersOn(false);
      setMessage("Reminders are off.");
    });

  const changeLocation = async (next: PrayerLocation) => {
    const subscription = await currentSubscription();
    if (subscription) await saveReminder(subscription, next);
    saveLocation(next);
  };

  return (
    <section
      aria-label={t("Today's azkar")}
      className="overflow-hidden rounded-2xl border border-white/20 bg-white p-5 text-black sm:p-7"
    >
      <SkyScene className="-mx-5 -mt-5 mb-5 h-44 sm:-mx-7 sm:-mt-7 sm:mb-6 sm:h-52" />
      <div className="flex items-center gap-2 text-sm font-semibold">
        <PeriodIcon className="h-4 w-4" aria-hidden />
        {t(isEvening ? "Time for the evening azkar" : "Time for the morning azkar")}
      </div>
      <Link
        href={`/${period}-azkar`}
        className="mt-4 flex min-h-[3.25rem] items-center justify-between gap-3 rounded-xl bg-black px-5 py-3 text-base font-bold text-white hover:bg-neutral-800"
      >
        {t(`Read ${period} azkar`)}
        <ArrowRight className="h-5 w-5 shrink-0 rtl:rotate-180" aria-hidden />
      </Link>

      {location && times ? (
        <dl className="mt-5 grid grid-cols-4 border-y border-black/15 py-3 text-center">
          {(
            [
              ["Fajr", times.fajr],
              ["Sunrise", times.sunrise],
              ["Asr", times.asr],
              ["Maghrib", times.maghrib],
            ] as const
          ).map(([label, time]) => (
            <div key={label}>
              <dt className="text-xs text-neutral-600">{t(label)}</dt>
              <dd dir="ltr" className="mt-0.5 text-sm font-bold tabular-nums">{clock(time)}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {location ? (
        <label className="mt-4 flex items-center justify-between gap-3 text-sm">
          {t("Asr time")}
          <select
            value={location.hanafi ? "hanafi" : "standard"}
            disabled={busy}
            onChange={(e) => {
              const hanafi = e.target.value === "hanafi";
              void run(() => changeLocation({ ...location, hanafi }));
            }}
            className="min-h-[2.75rem] rounded-lg border border-black/30 bg-white px-3 text-black"
          >
            <option value="standard">{t("Shafi, Maliki, Hanbali")}</option>
            <option value="hanafi">{t("Hanafi")}</option>
          </select>
        </label>
      ) : null}

      <button
        type="button"
        disabled={busy}
        onClick={() =>
          void run(async () => changeLocation(await askForLocation(location?.hanafi ?? false)))
        }
        className="mt-4 inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-bold underline-offset-4 hover:underline disabled:opacity-60"
      >
        <MapPin className="h-4 w-4" aria-hidden />
        {t(location ? "Update my location" : "Show prayer times for my location")}
      </button>

      <button
        type="button"
        disabled={busy}
        onClick={() => void (remindersOn ? turnOff() : turnOn())}
        className="mt-2 inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-xl border border-black px-5 text-sm font-bold hover:bg-neutral-100 disabled:opacity-60"
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : remindersOn ? (
          <BellOff className="h-4 w-4" aria-hidden />
        ) : (
          <Bell className="h-4 w-4" aria-hidden />
        )}
        {t(remindersOn ? "Turn off reminders" : "Remind me after Fajr and Asr")}
      </button>
      <p className="mt-3 text-sm text-neutral-700" role="status">
        {t(
          message ||
            (remindersOn
              ? "You will be reminded after Fajr and after Asr."
              : "Uses your approximate location to find your prayer times.")
        )}
      </p>
    </section>
  );
}
