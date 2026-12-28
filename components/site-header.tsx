"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarRange,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Settings,
  Sun,
  Target,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

type NavItem = {
  href: string;
  label: string;
  Icon: typeof LayoutDashboard;
  /** Match only exact path (for home). */
  exact?: boolean;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Azkar",
    items: [
      { href: "/", label: "Home", Icon: Home, exact: true },
      { href: "/morning-azkar", label: "Morning Azkar", Icon: Sun },
      { href: "/evening-azkar", label: "Evening Azkar", Icon: Moon },
    ],
  },
  {
    label: "Work log",
    items: [
      { href: "/work-log", label: "Dashboard", Icon: LayoutDashboard },
      { href: "/manage", label: "Manage", Icon: Settings },
      { href: "/monthly-targets", label: "Monthly Targets", Icon: Target },
      { href: "/yearly-targets", label: "Yearly Plans", Icon: CalendarRange },
    ],
  },
];

/** Azkar links sit in the bar on wide screens; everything is in the menu. */
const BAR_ITEMS = NAV_GROUPS[0].items;

function isActive(pathname: string, item: NavItem): boolean {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function navLinkClass(active: boolean, compact = false) {
  return `inline-flex items-center gap-2 rounded-xl font-semibold transition-all ${
    compact ? "px-3 py-2 text-sm w-full" : "px-3 py-2 text-sm"
  } ${
    active
      ? "bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-cyan-2)] text-black shadow-[0_0_18px_-4px_var(--accent-cyan-glow)]"
      : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-white"
  }`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-neutral-950/90 backdrop-blur-xl safe-top">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex shrink items-center rounded-xl py-1 transition-opacity hover:opacity-90"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Azkar"
            className="h-9 w-auto shrink-0 sm:h-10"
          />
        </Link>

        <nav
          className="ml-auto hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {BAR_ITEMS.map((item) => {
            const active = isActive(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={navLinkClass(active)}
                aria-current={active ? "page" : undefined}
              >
                <item.Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="touch-target inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)] bg-white/5 text-white transition-colors hover:border-[var(--accent-cyan)]/40"
            aria-expanded={mobileOpen}
            aria-controls="site-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-x-0 top-full z-40 h-[100dvh] bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="site-menu"
            className="relative z-50 border-t border-[var(--card-border)] bg-neutral-950 px-4 py-4"
            aria-label="All pages"
          >
            <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
              {NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {group.label}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const active = isActive(pathname, item);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={navLinkClass(active, true)}
                            aria-current={active ? "page" : undefined}
                          >
                            <item.Icon className="h-4 w-4 shrink-0" />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </>
      ) : null}
    </header>
  );
}
