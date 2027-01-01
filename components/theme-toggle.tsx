"use client";

import { Moon, Sun } from "lucide-react";
import { useLang } from "@/hooks/useLang";

/** The theme lives as a class on <html>; CSS picks the icon, so no state is needed. */
function toggleTheme() {
  const light = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {
    // ignore storage errors
  }
}

export function ThemeToggle() {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t("Switch between dark and light mode")}
      title={t("Dark or light mode")}
      className="touch-target inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)] bg-white/5 text-white transition-colors hover:bg-white/10"
    >
      <Sun className="h-5 w-5 [.light_&]:hidden" aria-hidden />
      <Moon className="hidden h-5 w-5 [.light_&]:block" aria-hidden />
    </button>
  );
}
