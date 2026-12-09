import type { ReactNode } from "react";

/** A labelled block: a handwritten heading, content below. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = `${title.toLowerCase().replace(/\W+/g, "-")}-heading`;
  return (
    <section aria-labelledby={id} className="mt-20 sm:mt-24">
      <h2 id={id} className="-rotate-1 font-hand text-[22px] leading-none text-foreground">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
