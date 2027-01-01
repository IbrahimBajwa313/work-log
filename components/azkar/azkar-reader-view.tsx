"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Minus,
  Moon,
  Plus,
  Sun,
  Type,
} from "lucide-react";
import type { AdhkarItem, AfterNamaz, AzkarCollection, AzkarProgressSummary } from "@/lib/azkar";
import { computeAzkarProgress, getAdhkarCount } from "@/lib/azkar";
import { loadProgress, localDateKey, saveProgress, type DayProgress } from "@/lib/azkar-progress";
import { AZKAR_INTRO_UR, getAdhkarUrdu } from "@/lib/data/azkar-ur";
import { AZKAR_CONFIG, type AzkarConfig } from "@/lib/data/azkar-config";
import { EVENING_ADHKAR } from "@/lib/data/evening-azkar";
import { MORNING_ADHKAR } from "@/lib/data/morning-azkar";
import { getAfterNamazAdhkar, IN_NAMAZ_ADHKAR } from "@/lib/data/namaz-azkar";
import { getCurrentNamaz } from "@/lib/prayer-times";
import { useLang, type Lang } from "@/hooks/useLang";
import { usePrayerDay } from "@/hooks/usePrayerDay";
import { SkyScene } from "@/components/azkar/sky-scene";
import { indoPak } from "@/lib/fonts";

const AFTER_NAMAZ: [AfterNamaz, string][] = [
  ["fajr", "Fajr"],
  ["dhuhr", "Dhuhr"],
  ["asr", "Asr"],
  ["maghrib", "Maghrib"],
  ["isha", "Isha"],
  ["witr", "Witr"],
];

const ICONS = { morning: Sun, evening: Moon, "after-namaz": CheckCircle2, "in-namaz": BookOpen };

function getItems(collection: AzkarCollection, namaz: AfterNamaz): AdhkarItem[] {
  switch (collection) {
    case "morning":
      return MORNING_ADHKAR;
    case "evening":
      return EVENING_ADHKAR;
    case "after-namaz":
      return getAfterNamazAdhkar(namaz);
    case "in-namaz":
      return IN_NAMAZ_ADHKAR;
  }
}

function formatDuration(totalSeconds: number, lang: Lang): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (lang === "ur") {
    if (h > 0) return `${h} گھنٹے ${m} منٹ`;
    if (m > 0) return `${m} منٹ ${s} سیکنڈ`;
    return `${s} سیکنڈ`;
  }
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

const AZKAR_FONT_SIZE_KEY = "azkar-arabic-font-size";
const AZKAR_FONT_SIZES_PX = [18, 22, 26, 30, 34, 38] as const;
const AZKAR_FONT_SIZE_DEFAULT_INDEX = 1;

function useAzkarFontSize() {
  const [sizeIndex, setSizeIndex] = useState(AZKAR_FONT_SIZE_DEFAULT_INDEX);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(AZKAR_FONT_SIZE_KEY);
      if (stored === null) return;
      const parsed = Number.parseInt(stored, 10);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed < AZKAR_FONT_SIZES_PX.length) {
        setSizeIndex(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const decrease = useCallback(() => {
    setSizeIndex((current) => {
      const next = Math.max(0, current - 1);
      try {
        window.localStorage.setItem(AZKAR_FONT_SIZE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const increase = useCallback(() => {
    setSizeIndex((current) => {
      const next = Math.min(AZKAR_FONT_SIZES_PX.length - 1, current + 1);
      try {
        window.localStorage.setItem(AZKAR_FONT_SIZE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return {
    arabicFontSizePx: AZKAR_FONT_SIZES_PX[sizeIndex],
    canDecrease: sizeIndex > 0,
    canIncrease: sizeIndex < AZKAR_FONT_SIZES_PX.length - 1,
    decrease,
    increase,
  };
}

function AzkarFontSizeControls({
  arabicFontSizePx,
  canDecrease,
  canIncrease,
  onDecrease,
  onIncrease,
  layout = "default",
}: {
  arabicFontSizePx: number;
  canDecrease: boolean;
  canIncrease: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
  layout?: "default" | "sidebar";
}) {
  const { t } = useLang();
  const buttonClass =
    "inline-flex items-center justify-center rounded-lg border border-[var(--card-border)] bg-white/5 text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40";
  const buttonSize = layout === "sidebar" ? "h-9 w-9" : "h-10 w-10";

  return (
    <div
      className={
        layout === "sidebar" ? "flex items-center justify-between gap-2" : "flex items-center gap-2"
      }
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={!canDecrease}
        className={`${buttonClass} ${buttonSize}`}
        aria-label={t("Decrease azkar text size")}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className={`tabular-nums font-bold text-white ${
          layout === "sidebar"
            ? "min-w-[4rem] text-center text-sm"
            : "min-w-[3.5rem] text-center text-sm"
        }`}
        aria-live="polite"
      >
        {arabicFontSizePx}px
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={!canIncrease}
        className={`${buttonClass} ${buttonSize}`}
        aria-label={t("Increase azkar text size")}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function AzkarDesktopSidebar({
  summary,
  config,
  progressPct,
  totalSecondsSpent,
  fontSize,
}: {
  /** Null hides the progress and time blocks. */
  summary: AzkarProgressSummary | null;
  config: AzkarConfig;
  progressPct: number;
  totalSecondsSpent: number;
  fontSize: ReturnType<typeof useAzkarFontSize>;
}) {
  const { lang, t } = useLang();
  return (
    // SiteHeader height at sm+: 73px plus its .safe-top padding; keep in sync with site-header.tsx
    <aside
      className="hidden sm:block shrink-0 sticky top-[calc(73px+max(0.75rem,env(safe-area-inset-top,0px)))] h-[calc(100dvh-73px-max(0.75rem,env(safe-area-inset-top,0px)))] w-[11.5rem] md:w-52 lg:w-60 xl:w-64 py-6 ps-4 md:ps-6"
      aria-label={t("Reading progress and settings")}
    >
      <div className="glass-card flex max-h-full flex-col gap-4 overflow-y-auto rounded-2xl p-4 md:p-5">
        {summary ? (
          <>
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {t("Progress")}
              </p>
              <div className="flex items-center gap-3 md:gap-4">
                <div
                  className="relative h-28 w-3 shrink-0 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10 md:h-36 lg:h-44"
                  aria-hidden
                >
                  <AzkarProgressFill progressPct={progressPct} config={config} />
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-extrabold tabular-nums leading-none text-white md:text-3xl">
                    {summary.read}
                    <span className="text-lg font-bold text-[var(--text-secondary)] md:text-xl">
                      /{summary.total}
                    </span>
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                    {Math.round(progressPct)}% {t("complete")}
                  </p>
                  {summary.complete ? (
                    <span
                      className={`mt-2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${config.accentText} ${config.accentBorder} ${config.accentBg}`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {t("Done")}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-3 ${config.accentBorder} ${config.accentBg}`}>
              <div className="mb-1 flex items-center gap-1.5 text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="text-[10px] font-bold uppercase tracking-wide">{t("Time spent")}</span>
              </div>
              <p className="text-lg font-bold tabular-nums text-white md:text-xl">
                {formatDuration(totalSecondsSpent, lang)}
              </p>
            </div>
          </>
        ) : null}

        <div className={summary ? "border-t border-[var(--card-border)] pt-4" : undefined}>
          <div className="mb-3 flex items-center gap-2">
            <Type className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" aria-hidden />
            <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">
              {t("Arabic text size")}
            </span>
          </div>
          <AzkarFontSizeControls
            arabicFontSizePx={fontSize.arabicFontSizePx}
            canDecrease={fontSize.canDecrease}
            canIncrease={fontSize.canIncrease}
            onDecrease={fontSize.decrease}
            onIncrease={fontSize.increase}
            layout="sidebar"
          />
        </div>
      </div>
    </aside>
  );
}

function AzkarMobileBottomBar({
  progressPct,
  config,
  arabicFontSizePx,
  canDecrease,
  canIncrease,
  onDecrease,
  onIncrease,
}: {
  progressPct: number;
  config: AzkarConfig;
  arabicFontSizePx: number;
  canDecrease: boolean;
  canIncrease: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  const { t } = useLang();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--card-border)] bg-neutral-950/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-8px_32px_rgba(0,0,0,0.45)] sm:hidden"
      role="toolbar"
      aria-label={t("Azkar text size")}
    >
      <div className="relative h-1.5 overflow-hidden bg-white/10" aria-hidden>
        <AzkarProgressFill progressPct={progressPct} config={config} horizontal />
      </div>
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
          <Type className="h-4 w-4 shrink-0" aria-hidden />
          <span className="font-semibold text-white">{t("Text size")}</span>
        </div>
        <AzkarFontSizeControls
          arabicFontSizePx={arabicFontSizePx}
          canDecrease={canDecrease}
          canIncrease={canIncrease}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
        />
      </div>
    </div>,
    document.body,
  );
}

function AdhkarCard({
  item,
  text,
  index,
  counted,
  count,
  onIncrement,
  onComplete,
  onReset,
  config,
  arabicFontSizePx,
}: {
  item: AdhkarItem;
  /** The title, translation and virtue in the chosen language. */
  text: Pick<AdhkarItem, "title" | "translation" | "virtue">;
  index: number;
  counted: boolean;
  count: number;
  onIncrement: () => void;
  onComplete: () => void;
  onReset: () => void;
  config: AzkarConfig;
  arabicFontSizePx: number;
}) {
  const { t } = useLang();
  const [openTranslation, setOpenTranslation] = useState(false);
  const [openVirtue, setOpenVirtue] = useState(false);
  const hasVirtue = text.virtue.trim().length > 0;
  const done = counted && count >= item.repeatCount;
  const showTasbih = item.repeatCount > 1 || !done;

  const tasbihButtonClass =
    "flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-xl font-extrabold text-black transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60";

  const secondaryButtonClass = `rounded-lg border px-3 py-2 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${config.accentBorder} ${config.accentText} bg-white/5 hover:bg-white/10`;

  return (
    <article
      className={`rounded-xl border p-5 transition-colors ${
        done
          ? `${config.accentBorder} ${config.accentBg}`
          : "border-[var(--card-border)] bg-[var(--card-bg)]/80"
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-xs font-bold text-[var(--text-secondary)]">#{index + 1}</span>
          <h2 className="text-base font-bold text-white">{text.title}</h2>
          {item.repeatCount > 1 ? (
            <span
              className={`text-xs font-semibold rounded-full border px-2 py-0.5 ${config.accentText} border-current/30 bg-white/5`}
            >
              ×{item.repeatCount}
            </span>
          ) : null}
        </div>
        <p
          className={`${indoPak.className} leading-loose text-right text-white whitespace-pre-line transition-[font-size] duration-200`}
          style={{ fontSize: `${arabicFontSizePx}px` }}
          dir="rtl"
          lang="ar"
        >
          {item.arabic}
        </p>

        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={() => setOpenTranslation((v) => !v)}
            className="w-full flex items-center justify-between rounded-lg border border-[var(--card-border)] bg-white/5 px-3 py-2 text-sm font-semibold text-[var(--accent-cyan)] hover:bg-white/10"
          >
            {t("Translation")}
            {openTranslation ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          {openTranslation ? (
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] px-1">
              {text.translation}
            </p>
          ) : null}

          {hasVirtue ? (
            <>
              <button
                type="button"
                onClick={() => setOpenVirtue((v) => !v)}
                className={`w-full flex items-center justify-between rounded-lg border border-[var(--card-border)] bg-white/5 px-3 py-2 text-sm font-semibold ${config.accentText} hover:bg-white/10`}
              >
                {t(counted ? "Virtue" : "When to say it")}
                {openVirtue ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {openVirtue ? (
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] px-1">
                  {text.virtue}
                </p>
              ) : null}
            </>
          ) : null}

          {counted ? (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <p
                  className={`text-3xl font-extrabold tabular-nums leading-none ${
                    done ? config.accentText : "text-white"
                  }`}
                  aria-live="polite"
                >
                  {count}
                  <span className="text-xl font-bold text-[var(--text-secondary)]">
                    /{item.repeatCount}
                  </span>
                </p>
                {done ? (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${config.accentText}`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {t("Done")}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
                {showTasbih ? (
                  <>
                    <button
                      type="button"
                      disabled={done}
                      onClick={onComplete}
                      className={secondaryButtonClass}
                    >
                      {t("Mark complete")}
                    </button>
                    <button
                      type="button"
                      disabled={done}
                      onClick={onIncrement}
                      className={tasbihButtonClass}
                      dir="ltr"
                      aria-label={`${t("Count one repetition")} (${count} ${t("of")} ${item.repeatCount})`}
                    >
                      +1
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={onReset} className={secondaryButtonClass}>
                    {t("Reset")}
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function AzkarProgressFill({
  progressPct,
  config,
  horizontal = false,
}: {
  progressPct: number;
  config: AzkarConfig;
  horizontal?: boolean;
}) {
  const scale = Math.max(0, Math.min(1, progressPct / 100));
  return (
    <div
      className={`absolute inset-0 ${horizontal ? "origin-left bg-gradient-to-r rtl:origin-right rtl:bg-gradient-to-l" : "origin-top bg-gradient-to-b"} ${config.progressFrom} ${config.progressTo} transition-transform duration-500 ease-out`}
      style={{
        transform: horizontal ? `scaleX(${scale})` : `scaleY(${scale})`,
      }}
    />
  );
}

export function AzkarReaderView({ collection }: { collection: AzkarCollection }) {
  const config = AZKAR_CONFIG[collection];
  const { lang, t } = useLang();
  const HeaderIcon = ICONS[collection];
  // These are learned before the prayer, not counted on a phone during it.
  const counted = collection !== "in-namaz";

  const { now, times } = usePrayerDay();
  const [pickedNamaz, setPickedNamaz] = useState<AfterNamaz | null>(null);
  const namaz = pickedNamaz ?? (now && times ? getCurrentNamaz(times, now) : "fajr");
  const items = getItems(collection, namaz);
  const setId = collection === "after-namaz" ? `after-${namaz}` : collection;

  const [progress, setProgress] = useState<DayProgress>({ date: "", counts: {}, seconds: 0 });
  const fontSize = useAzkarFontSize();

  useEffect(() => setProgress(loadProgress(setId)), [setId]);

  const update = useCallback(
    (change: (prev: DayProgress) => DayProgress) =>
      setProgress((prev) => {
        const next = change(prev.date === localDateKey() ? prev : loadProgress(setId));
        saveProgress(setId, next);
        return next;
      }),
    [setId],
  );

  const setCount = (adhkarId: string, toCount: (current: number) => number) => {
    // Stay on this prayer even if the next one begins while the user is still reading.
    setPickedNamaz(namaz);
    update((prev) => ({
      ...prev,
      counts: { ...prev.counts, [adhkarId]: toCount(prev.counts[adhkarId] ?? 0) },
    }));
  };

  // Count reading time only while the tab is visible.
  useEffect(() => {
    if (!counted) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        update((prev) => ({ ...prev, seconds: prev.seconds + 1 }));
      }
    }, 1000);
    return () => clearInterval(id);
  }, [counted, update]);

  const summary = computeAzkarProgress(progress.counts, items);
  const progressPct = (summary.read / summary.total) * 100;

  return (
    <div
      className="min-h-[100dvh] text-white pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] sm:pb-16"
      style={{ background: "var(--bg-gradient)" }}
    >
      <div className="mx-auto flex max-w-7xl items-start">
        <AzkarDesktopSidebar
          summary={counted ? summary : null}
          config={config}
          progressPct={progressPct}
          totalSecondsSpent={progress.seconds}
          fontSize={fontSize}
        />

        <div className="min-w-0 flex-1 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {t("Back to home")}
          </Link>

          <SkyScene
            period={collection === "morning" || collection === "evening" ? collection : undefined}
            className="mb-5 h-40 rounded-2xl sm:h-52"
          />

          <header className="mb-6 lg:mb-8">
            <div className="flex items-center gap-2 mb-2">
              <HeaderIcon className={`w-5 h-5 ${config.accentMuted}`} />
              <p className={`text-xs uppercase tracking-wider font-bold ${config.accentText}`}>
                {t(config.label)}
              </p>
            </div>
            <h1
              className={`text-3xl font-extrabold bg-gradient-to-r sm:text-4xl lg:text-[2.5rem] lg:leading-tight ${config.progressFrom} ${config.progressTo} bg-clip-text text-transparent`}
            >
              {t(config.title)}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed lg:max-w-2xl lg:text-base">
              {lang === "ur" ? AZKAR_INTRO_UR[collection] : config.intro}
            </p>

            {collection === "after-namaz" ? (
              <div
                role="group"
                aria-label={t("Which prayer have you finished?")}
                className="mt-4 flex flex-wrap gap-2"
              >
                {AFTER_NAMAZ.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={namaz === value}
                    onClick={() => setPickedNamaz(value)}
                    className={`min-h-[2.75rem] rounded-xl border px-4 text-sm font-bold transition-colors ${
                      namaz === value
                        ? "border-white bg-white text-black"
                        : "border-[var(--card-border)] bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {t(label)}
                  </button>
                ))}
              </div>
            ) : null}

            {counted ? (
              <div className="mt-3 flex flex-wrap items-center gap-2 sm:hidden">
                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="font-bold text-white tabular-nums">
                    {summary.read}/{summary.total}
                  </span>{" "}
                  {t("recitations")}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--card-border)] bg-white/5 px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDuration(progress.seconds, lang)}
                </span>
                {summary.complete ? (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${config.accentText} border-current/40 bg-white/5`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t(config.completeLabel)}
                  </span>
                ) : null}
              </div>
            ) : null}
          </header>

          <div className="space-y-4">
            {items.map((item, index) => (
              <AdhkarCard
                key={item.id}
                item={item}
                text={(lang === "ur" && getAdhkarUrdu(collection, item)) || item}
                index={index}
                counted={counted}
                count={getAdhkarCount(progress.counts, item)}
                onIncrement={() => setCount(item.id, (n) => Math.min(n + 1, item.repeatCount))}
                onComplete={() => setCount(item.id, () => item.repeatCount)}
                onReset={() => setCount(item.id, () => 0)}
                config={config}
                arabicFontSizePx={fontSize.arabicFontSizePx}
              />
            ))}

            <div className="mt-8 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)]/80 p-6 text-center">
              {counted && summary.complete ? (
                <p
                  className={`mb-4 flex items-center justify-center gap-1.5 text-sm font-bold ${config.accentText}`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {t(config.completeLabel)}
                </p>
              ) : (
                <p className="mb-4 text-sm font-semibold text-white">
                  {t(`You've reached the end of the ${config.name} adhkār.`)}
                </p>
              )}
              {counted ? (
                <p className="mb-4 flex items-center justify-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <Clock className="w-3.5 h-3.5" />
                  {t("Time spent")}: {formatDuration(progress.seconds, lang)}
                </p>
              ) : null}
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-extrabold text-black transition-colors hover:bg-neutral-200"
              >
                {t("Back to home")}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <AzkarMobileBottomBar
        progressPct={counted ? progressPct : 0}
        config={config}
        arabicFontSizePx={fontSize.arabicFontSizePx}
        canDecrease={fontSize.canDecrease}
        canIncrease={fontSize.canIncrease}
        onDecrease={fontSize.decrease}
        onIncrease={fontSize.increase}
      />
    </div>
  );
}
