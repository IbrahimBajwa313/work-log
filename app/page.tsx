import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Moon, Sun } from "lucide-react";
import { AzkarToday } from "@/components/azkar/azkar-today";
import { T } from "@/components/t";
import { getAdhkarUrdu } from "@/lib/data/azkar-ur";
import { EVENING_ADHKAR } from "@/lib/data/evening-azkar";
import { MORNING_ADHKAR } from "@/lib/data/morning-azkar";
import { getAfterNamazAdhkar, IN_NAMAZ_ADHKAR } from "@/lib/data/namaz-azkar";
import { indoPak } from "@/lib/fonts";

const COLLECTIONS = [
  {
    collection: "morning",
    href: "/morning-azkar",
    title: "Morning azkar",
    when: "After Fajr, until sunrise",
    Icon: Sun,
    items: MORNING_ADHKAR,
  },
  {
    collection: "evening",
    href: "/evening-azkar",
    title: "Evening azkar",
    when: "After Asr, until Maghrib",
    Icon: Moon,
    items: EVENING_ADHKAR,
  },
  {
    collection: "after-namaz",
    href: "/after-namaz-azkar",
    title: "After namaz",
    when: "After each of the five prayers and Witr",
    Icon: CheckCircle2,
    items: getAfterNamazAdhkar("fajr"),
  },
  {
    collection: "in-namaz",
    href: "/in-namaz-azkar",
    title: "In namaz",
    when: "From wudu and the adhan to the salam",
    Icon: BookOpen,
    items: IN_NAMAZ_ADHKAR,
  },
] as const;

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <T>Begin and end your day with the remembrance of Allah</T>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
            <T>
              Read the morning, evening and namaz azkar from the Sunnah in Arabic, with translation
              and virtue. Count each one as you recite. Free, with no account needed.
            </T>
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
            <T>O you who believe, remember Allah often, and glorify Him morning and evening.</T>
          </p>
        </blockquote>
        <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">
          <T>Surah al-Ahzab 33:41–42</T>
        </figcaption>
      </figure>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:px-6 sm:pb-24 md:grid-cols-2">
        {COLLECTIONS.map(({ collection, href, title, when, Icon, items }) => (
          <section key={href} className="flex flex-col rounded-2xl border border-white/20 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold"><T>{title}</T></h2>
                <p className="mt-1 text-[var(--text-secondary)]"><T>{when}</T></p>
              </div>
              <Icon className="h-7 w-7 shrink-0" aria-hidden />
            </div>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {items.slice(0, 5).map((item) => (
                <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span><T ur={getAdhkarUrdu(collection, item)?.title}>{item.title}</T></span>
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
              {collection === "after-namaz" ? (
                <T>Choose your prayer</T>
              ) : (
                <T ur={`تمام ${items.length} پڑھیں`}>{`Read all ${items.length}`}</T>
              )}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </section>
        ))}
      </div>
    </main>
  );
}
