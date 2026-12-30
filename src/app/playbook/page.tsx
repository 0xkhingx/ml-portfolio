import type { Metadata } from "next";
import { LightCardEmbed } from "@/components/lab/light-card/light-card-embed";
import { Clip } from "@/components/playbook/clip";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { CONCEPTS, STUDIES, type Play } from "@/data/playbook";

const description =
  "Concept and interaction work by Dre (0xkhingx): thread, rain, radio and sky, made to be touched.";

export const metadata: Metadata = {
  title: "Playbook",
  description,
  alternates: { canonical: "/playbook" },
  openGraph: { title: "Playbook · Dre (0xkhingx)", description, url: "/playbook" },
};

function Plays({ items }: { items: Play[] }) {
  return (
    <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.slug} className={item.wide ? "sm:col-span-2" : undefined}>
          <div className="relative overflow-hidden rounded-xl bg-lilac ring-1 ring-white/10">
            <Clip slug={item.slug} alt={item.alt} />
            {item.href ? (
              // A bigger target for the link below, so it stays out of the tab order and screen readers.
              <a href={item.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden className="absolute inset-0" />
            ) : null}
          </div>
          <h3 className="mt-3 text-foreground">
            {item.href ? <TextLink href={item.href}>{item.name}</TextLink> : item.name}
          </h3>
          <p className="mt-0.5 text-pretty text-ink">{item.line}</p>
          <p className="mt-1.5 text-pretty font-hand leading-snug text-coral">{item.play}</p>
        </li>
      ))}
    </ul>
  );
}

export default function PlaybookPage() {
  return (
    <>
      <h1 className="text-foreground">Playbook</h1>
      <p className="mt-2 text-pretty text-ink">
        Concepts and interactions I made to see how they&rsquo;d feel. Open one and put your hands on it.
      </p>

      <div className="mt-14">
        <Plays items={CONCEPTS} />
      </div>

      <Section title="try this one here">
        <div className="mx-auto aspect-[4/5] max-w-[380px] overflow-hidden rounded-xl ring-1 ring-white/10">
          <LightCardEmbed />
        </div>
        <h3 className="mt-3 text-foreground">
          <TextLink href="https://github.com/0xkhingx/light-card">Light card</TextLink>
        </h3>
        <p className="mt-0.5 text-pretty text-ink">A lamp that follows your clock, from a peach sunrise to a sleeping moon.</p>
        <p className="mt-1.5 font-hand leading-snug text-coral">Play the day, or poke the sun.</p>
      </Section>

      <Section title="studies">
        <p className="-mt-2 mb-6 text-pretty text-ink">Not online yet, so these are recordings.</p>
        <Plays items={STUDIES} />
      </Section>
    </>
  );
}
