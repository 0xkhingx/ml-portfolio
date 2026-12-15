"use client";

import { useEffect, useState } from "react";
import { posToHour, sampleDay, useClockHour, useSmoothedHour } from "./daylight";
import { TimeLightCard } from "./time-light-card";
import "./light-card.css";

/** How long the dawn → night time-lapse takes. */
const PLAY_MS = 16_000;

/** The light card on a page that changes with the day, plus one control: play the whole day. Fills its parent. */
export default function LightCardDemo() {
  const clock = useClockHour();
  const [override, setOverride] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const hour = useSmoothedHour(override ?? clock);
  const { vars } = sampleDay(hour);

  // Run the day from before dawn through to night, then return to the real time.
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = (now - start) / PLAY_MS;
      if (p >= 0.93) {
        setPlaying(false);
        setOverride(null);
        return;
      }
      setOverride(posToHour(p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div
      className="flex h-full flex-col items-center justify-center gap-4 px-4"
      style={{ ...vars, background: "var(--page)", color: "var(--muted)" }}
    >
      <TimeLightCard hour={hour} className="max-w-[88%]" />
      <button
        type="button"
        onClick={() => {
          setPlaying((p) => !p);
          setOverride(null);
        }}
        aria-pressed={playing}
        className="flex cursor-pointer items-center gap-1.5 py-1 text-[13px] transition-colors hover:text-[var(--ink)]"
      >
        <svg viewBox="0 0 10 10" className="size-2.5" fill="currentColor" aria-hidden>
          {playing ? <path d="M1.5 1.5h7v7h-7z" /> : <path d="M2 0.8v8.4L9 5z" />}
        </svg>
        {playing ? "stop" : "play the day"}
      </button>
    </div>
  );
}
