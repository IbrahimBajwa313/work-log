"use client";

import { useCallback, useSyncExternalStore } from "react";
import { UI_UR } from "@/lib/data/ui-ur";

export type Lang = "en" | "ur";

const LANG_KEY = "lang";
const LANG_EVENT = "lang-change";

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(LANG_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(LANG_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

/** `t` looks up the Urdu for an English string. */
export function useLang() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = useCallback((text: string) => (lang === "ur" ? UI_UR[text] ?? text : text), [lang]);
  return { lang, t };
}
