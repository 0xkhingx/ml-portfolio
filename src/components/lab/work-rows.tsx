"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { HandNote } from "@/components/lab/hand-note";
import { TextLink } from "@/components/ui/text-link";

export interface WorkLink {
  label: string;
  href: string;
}

export interface WorkRow {
  slug: string;
  name: string;
  /** What it does, in a few words. Shown while the row is closed. */
  what: string;
  role: string;
  year?: string;
  line: string;
  links: WorkLink[];
  image?: { src: string; alt: string };
  /** Stands in for the thumbnail when there is no screenshot. */
  icon?: string;
  /** The live thing itself, shown instead of a screenshot. */
  demo?: ReactNode;
  status: keyof typeof STATUS;
}

const STATUS = { live: "live", building: "in progress", code: "code and write-up" };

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
                <span className="relative grid h-8 w-12 shrink-0 place-items-center overflow-hidden rounded-md bg-lilac ring-1 ring-white/10">
                  {row.image ? (
                    <Image src={row.image.src} alt="" fill sizes="48px" className="object-cover object-top" />
                  ) : row.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny local icon, no optimisation needed
                    <img src={row.icon} alt="" className="h-5 w-5 object-contain" />
                  ) : (
                    <span className="font-mono text-[11px] text-accent">{row.name[0]}</span>
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="font-medium text-foreground sm:shrink-0">{row.name}</span>
                  <span className="min-w-0 text-[14px] leading-snug text-ink sm:truncate">{row.what}</span>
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
                      <p className="font-mono text-[12px] text-ink">{[row.role, row.year, STATUS[row.status]].filter(Boolean).join(" · ")}</p>
                      <p className="mt-2 text-pretty text-ink">{row.line}</p>
                      {row.demo ? (
                        <div className="mx-auto mt-4 aspect-[4/5] max-w-[320px] overflow-hidden rounded-lg ring-1 ring-white/10">{row.demo}</div>
                      ) : row.image ? (
                        <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-white/10">
                          <Image src={row.image.src} alt={row.image.alt} fill sizes="(max-width: 680px) 100vw, 620px" className="object-cover object-top" />
                        </div>
                      ) : null}
                      <div className="mt-4 flex gap-6">
                        {row.links.map((link) => (
                          <TextLink key={link.href} href={link.href} className="text-[14px]">{link.label}</TextLink>
                        ))}
                      </div>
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
