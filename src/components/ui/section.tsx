import type { ReactNode } from "react";

/** A quiet labelled block: small ink heading, content below. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = `${title.toLowerCase().replace(/\W+/g, "-")}-heading`;
  return (
    <section aria-labelledby={id} className="mt-20 sm:mt-24">
      <h2 id={id} className="text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
