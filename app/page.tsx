import Link from "next/link";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { AzkarToday } from "@/components/azkar/azkar-today";
import { EVENING_ADHKAR } from "@/lib/data/evening-azkar";
import { MORNING_ADHKAR } from "@/lib/data/morning-azkar";
import { indoPak } from "@/lib/fonts";

const COLLECTIONS = [
  {
    href: "/morning-azkar",
    title: "Morning azkar",
    when: "After Fajr, until sunrise",
    Icon: Sun,
    items: MORNING_ADHKAR,
  },
  {
    href: "/evening-azkar",
    title: "Evening azkar",
    when: "After Asr, until Maghrib",
    Icon: Moon,
    items: EVENING_ADHKAR,
  },
];

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Begin and end your day with the remembrance of Allah
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
            Read the morning and evening azkar from the Sunnah in Arabic, with translation and
            virtue. Count each one as you recite. Free, with no account needed.
          </p>
        </div>
        <AzkarToday />
      </div>

      <figure className="mx-auto max-w-4xl px-4 pb-12 text-center sm:px-6 sm:pb-20">
        <blockquote>
          <p dir="rtl" lang="ar" className={`${indoPak.className} text-2xl leading-loose sm:text-3xl sm:leading-loose`}>
            يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا
          </p>
          <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
            O you who believe, remember Allah often, and glorify Him morning and evening.
          </p>
        </blockquote>
        <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">
          Surah al-Ahzab 33:41–42
        </figcaption>
      </figure>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:px-6 sm:pb-24 md:grid-cols-2">
        {COLLECTIONS.map(({ href, title, when, Icon, items }) => (
          <section key={href} className="flex flex-col rounded-2xl border border-white/20 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{title}</h2>
                <p className="mt-1 text-[var(--text-secondary)]">{when}</p>
              </div>
              <Icon className="h-7 w-7 shrink-0" aria-hidden />
            </div>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {items.slice(0, 5).map((item) => (
                <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span>{item.title}</span>
                  <span className="shrink-0 tabular-nums text-[var(--text-secondary)]">
                    ×{item.repeatCount}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={href}
              className="mt-5 inline-flex min-h-[2.75rem] items-center gap-2 self-start font-bold underline-offset-4 hover:underline"
            >
              Read all {items.length}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </section>
        ))}
      </div>
    </main>
  );
}
