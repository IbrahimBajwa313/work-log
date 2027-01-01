"use client";

import { useEffect } from "react";
import { saveLang, useLang } from "@/hooks/useLang";

export function LangToggle() {
  const { lang } = useLang();
  const urdu = lang === "ur";

  // The script in layout.tsx sets these before first paint; this follows later changes.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <button
      type="button"
      onClick={() => saveLang(urdu ? "en" : "ur")}
      aria-label={urdu ? "English میں دیکھیں" : "Switch to Urdu (اردو)"}
      className="touch-target inline-flex h-10 items-center justify-center rounded-xl border border-[var(--card-border)] bg-white/5 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
    >
      {urdu ? "English" : "اردو"}
    </button>
  );
}
