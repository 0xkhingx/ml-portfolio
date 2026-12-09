"use client";

import type { ReactNode } from "react";
import { isDay, subsolarPoint } from "@/lib/sun";
import { useNow } from "@/lib/use-now";

const TONES = {
  lilac: "bg-accent",
  mint: "bg-mint",
  amber: "bg-amber",
  coral: "bg-coral",
};

export type StickerTone = keyof typeof TONES;

/** A small tilted badge slapped on a screenshot; straightens up when hovered. */
export function Sticker({
  children,
  tone = "lilac",
  className = "",
}: {
  children: ReactNode;
  tone?: StickerTone;
  className?: string;
}) {
  return (
    <span
      className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium lowercase text-[#17161a] shadow-[0_6px_16px_-6px_rgb(0_0_0/0.6),inset_0_-1px_0_rgb(0_0_0/0.15)] ring-1 ring-black/10 transition-transform duration-300 ease-out hover:rotate-0 hover:scale-105 motion-reduce:transition-none ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/** Live: whether the sun is up in Lagos right now, the same sum the Solar System app runs. */
export function LagosSunSticker({ className = "" }: { className?: string }) {
  const now = useNow();
  if (now === null) return null;
  const day = isDay(6.52, 3.38, subsolarPoint(new Date(now)));
  return (
    <Sticker tone={day ? "amber" : "lilac"} className={className}>
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#17161a] motion-reduce:animate-none" aria-hidden />
      {day ? "sun's up in lagos" : "night in lagos"}
    </Sticker>
  );
}
