"use client";

import { useEffect, useState } from "react";
import { DayScrubber } from "./day-scrubber";
import { posToHour, sampleDay, useClockHour, useSmoothedHour } from "./daylight";
import { TimeLightCard } from "./time-light-card";
import "./light-card.css";

/** How long the dawn → night time-lapse takes. */
const PLAY_MS = 16_000;

/** The light card with its day scrubber, on a page that changes with the day. Ported from the light-card repo's App. */
export default function LightCardDemo() {
  const clock = useClockHour();
  const [override, setOverride] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [showScrubber, setShowScrubber] = useState(true);

  const target = override ?? clock;
  const hour = useSmoothedHour(target);
  const { vars } = sampleDay(hour);

  // "play sunrise": run the whole day from before dawn through to night, then stop.
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = (now - start) / PLAY_MS;
      if (p >= 0.93) {
        setPlaying(false);
        return;
      }
      setOverride(posToHour(p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className="px-6 py-8 sm:px-10" style={{ ...vars, background: "var(--page)" }}>
      <div className="mx-auto w-full max-w-[22rem]">
        <TimeLightCard hour={hour} onEdit={() => setShowScrubber((s) => !s)} />
        <div
          className="mt-6 px-1 transition-[opacity,transform] duration-300"
          style={{
            opacity: showScrubber ? 1 : 0,
            transform: showScrubber ? "none" : "translateY(-6px)",
            visibility: showScrubber ? "visible" : "hidden",
          }}
        >
          <DayScrubber
            hour={target}
            live={override === null && !playing}
            onChange={(h) => {
              setPlaying(false);
              setOverride(h);
            }}
            onLive={() => {
              setPlaying(false);
              setOverride(null);
            }}
            playing={playing}
            onPlay={() => setPlaying((p) => !p)}
          />
        </div>
      </div>
    </div>
  );
}
