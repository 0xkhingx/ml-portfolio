"use client";

import type { ReactNode } from "react";

// shortcut: four sets of ~960px cover screens up to about 2880px wide, add a set for wider ones.
const SETS = [0, 1, 2, 3];

/**
 * Cards drifting slowly across the full page width, looping without a seam.
 * Holds still under the mouse or keyboard focus so links can be used; with reduced motion it is a plain scrolling row.
 * `copies` are the same cards with their links kept out of the tab order.
 */
export function Marquee({ label, cards, copies }: { label: string; cards: ReactNode[]; copies: ReactNode[] }) {
  return (
    <div
      role="group"
      aria-label={label}
      // Focusing an off-screen link scrolls the strip; put it back afterwards.
      onBlur={(e) => {
        e.currentTarget.scrollLeft = 0;
      }}
      className="marquee mx-[calc(50%-50vw)] overflow-hidden py-1.5"
    >
      <div className="marquee-track flex w-max">
        {SETS.map((set) => (
          <ul key={set} aria-hidden={set > 0 || undefined} className={`flex shrink-0 ${set > 0 ? "motion-reduce:hidden" : ""}`}>
            {(set > 0 ? copies : cards).map((card, i) => (
              <li key={i} className="mr-5 w-[300px] shrink-0">
                {card}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
