"use client";

import { useLang } from "@/hooks/useLang";

/** Translated text for server components. `ur` is for Urdu that is not in the UI dictionary. */
export function T({ children, ur }: { children: string; ur?: string }) {
  const { lang, t } = useLang();
  return <>{lang === "ur" && ur ? ur : t(children)}</>;
}
