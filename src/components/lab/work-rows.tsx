"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { HandNote } from "@/components/lab/hand-note";
import { TextLink } from "@/components/ui/text-link";

export interface WorkRow {
  slug: string;
  name: string;
  role: string;
  year?: string;
  line: string;
  href: string;
  linkLabel: string;
  icon?: string;
  image?: { src: string; alt: string };
  status: keyof typeof STATUS;
}

const STATUS = {
  live: { label: "live", dot: "bg-mint shadow-[0_0_8px] shadow-mint/60" },
  building: { label: "in progress", dot: "bg-amber" },
  code: { label: "code and write-up", dot: "bg-slate" },
};

/** Compact rows that unfold into a line, a screen and a link. */
export function WorkRows({ rows }: { rows: WorkRow[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="relative">
      <div className="absolute left-full top-1 ml-6 hidden w-40 xl:block" aria-hidden>
        <HandNote>every row unfolds, pick one</HandNote>
      </div>

      <ul className="-mx-3">
        {rows.map((row) => {
          const isOpen = open === row.slug;
          return (
            <li key={row.slug} className={`rounded-xl transition-colors duration-200 ${isOpen ? "bg-lilac/70" : ""}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`row-${row.slug}`}
                onClick={() => setOpen(isOpen ? null : row.slug)}
                className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 hover:bg-lilac/50 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-md bg-lilac ring-1 ring-white/10">
                  {row.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny local icon, no optimisation needed
                    <img src={row.icon} alt="" className="h-4 w-4 object-contain" />
                  ) : (
                    <span className="font-mono text-[11px] text-accent">{row.name[0]}</span>
                  )}
                </span>
                <span className="shrink-0 font-medium text-foreground">{row.name}</span>
                <span className="hidden min-w-0 truncate text-ink sm:block">{row.role}</span>
                <span className="ml-auto flex shrink-0 items-center gap-2 font-mono text-[12px] text-ink tabular-nums">
                  {row.year}
                  <span className={`h-1.5 w-1.5 rounded-full ${STATUS[row.status].dot}`} title={STATUS[row.status].label} />
                  <span className="sr-only">{STATUS[row.status].label}</span>
                </span>
                <span
                  aria-hidden
                  className={`grid h-5 w-5 shrink-0 place-items-center text-ink transition-transform duration-300 group-hover:text-foreground ${isOpen ? "rotate-45 text-accent" : ""}`}
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={`row-${row.slug}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-4 pt-1">
                      <p className="text-pretty text-ink sm:hidden">{row.role}</p>
                      <p className="text-pretty text-ink">{row.line}</p>
                      {row.image ? (
                        <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-white/10">
                          <Image src={row.image.src} alt={row.image.alt} fill sizes="(max-width: 680px) 100vw, 620px" className="object-cover object-top" />
                        </div>
                      ) : null}
                      <TextLink href={row.href} className="mt-4 inline-block text-[14px]">
                        {row.linkLabel}
                      </TextLink>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
