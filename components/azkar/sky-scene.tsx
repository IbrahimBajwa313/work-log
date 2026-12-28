"use client";

import type { AzkarPeriod } from "@/lib/azkar";
import { getSky } from "@/lib/prayer-times";
import { usePrayerDay } from "@/hooks/usePrayerDay";

// Fixed colours on purpose: the sky follows the sun, not the dark or light theme.
const NIGHT = "linear-gradient(#070b1f, #18224a 60%, #2c3768)";
const DAY = "linear-gradient(#3f8fd2, #8cc4ea 55%, #dceef8)";
const SUNRISE = "linear-gradient(#37427f, #8d6fa8 32%, #f0a08f 58%, #ffd9a0 80%)";
const SUNSET = "linear-gradient(#2a2358, #85366f 32%, #e2603f 60%, #ffb347 80%)";

const STARS = [
  [24, 30, 1], [58, 68, 0.7], [92, 22, 0.8], [128, 50, 1.1], [160, 18, 0.7], [188, 78, 0.8],
  [214, 36, 1], [246, 14, 0.7], [262, 62, 0.9], [338, 74, 0.8], [352, 20, 0.9], [382, 46, 1],
];

/**
 * The sky at the user's own time of day. With `period`, it shows that azkar's sunrise or
 * sunset whenever its time is not now.
 */
export function SkyScene({ period, className = "" }: { period?: AzkarPeriod; className?: string }) {
  const { now, times } = usePrayerDay();
  const sky = now && times ? getSky(times, now, period) : null;
  const isUp = sky !== null && sky.day >= 0 && sky.day <= 1;
  const land = isUp ? "#1f2a47" : "#0a0e22";

  return (
    <div aria-hidden className={`relative overflow-hidden bg-[#18224a] ${className}`}>
      {sky ? (
        <div className="absolute inset-0 animate-in fade-in duration-1000 motion-reduce:animate-none">
          <div className="absolute inset-0" style={{ background: isUp ? DAY : NIGHT }} />
          {isUp ? null : (
            <div style={{ opacity: 1 - sky.glow }}>
              <svg
                viewBox="0 0 400 160"
                preserveAspectRatio="xMidYMin slice"
                className="absolute inset-0 h-full w-full"
                fill="#fff"
              >
                {STARS.map(([cx, cy, r]) => (
                  <circle key={cx} cx={cx} cy={cy} r={r} />
                ))}
              </svg>
              <svg viewBox="0 0 24 24" className="absolute right-[14%] top-[14%] h-11 w-11" fill="#f6efd2">
                <path d="M12 3a9 9 0 1 0 9 9a7 7 0 0 1-9-9z" />
              </svg>
            </div>
          )}
          <div
            className="absolute inset-0"
            style={{ background: sky.isMorning ? SUNRISE : SUNSET, opacity: sky.glow }}
          />
          {isUp ? (
            <div
              className="absolute h-14 w-14 -translate-x-1/2 translate-y-1/2"
              style={{
                left: `${15 + sky.day * 70}%`,
                bottom: `${26 + Math.sin(Math.PI * sky.day) * 50}%`,
              }}
            >
              <div
                className={`h-full w-full rounded-full animate-in duration-1000 motion-reduce:animate-none ${
                  sky.isMorning ? "slide-in-from-bottom-10" : "slide-in-from-top-10"
                }`}
                style={{
                  background: "radial-gradient(#fffdf0 35%, #ffe08a)",
                  boxShadow: "0 0 32px 10px rgb(255 226 150 / 0.7), 0 0 90px 40px rgb(255 190 110 / 0.35)",
                }}
              />
            </div>
          ) : null}
          {/* The hills stretch to any width; the mosque keeps its shape. */}
          <svg
            viewBox="0 0 400 60"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-[38%] w-full"
          >
            <path d="M0 34Q60 14 130 30T270 26T400 30V60H0z" fill={isUp ? "#46587f" : "#1a2146"} />
            <path d="M0 48Q90 34 200 44T400 42V60H0z" fill={land} />
          </svg>
          <svg
            viewBox="160 0 80 60"
            className="absolute inset-x-0 bottom-0 h-[38%] w-full"
            fill={land}
          >
            {/* Hall and dome, finial, two minarets, their balconies. */}
            <path d="M180 60V30h7c0-8 6-11 13-16c7 5 13 8 13 16h7v30z" />
            <path d="M199.4 8h1.2v7h-1.2z" />
            <path d="M168 60V14l3-7l3 7v46zM226 60V14l3-7l3 7v46z" />
            <path d="M166.5 18h9v2h-9zM224.5 18h9v2h-9z" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}
