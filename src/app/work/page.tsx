import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { ProjectCard } from "@/components/work/project-card";
import { SHOWCASE } from "@/data/showcase";
import { SIDE_BUILDS } from "@/data/side-builds";
import { WORK_ITEMS } from "@/data/work-index";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Dre (0xkhingx): end-to-end products and experiments across software engineering, the web and machine learning, including Matchday, Architekture, Kynigma and MoodMix.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work · Dre (0xkhingx)",
    description:
      "Products, experiments, and systems built by Dre (0xkhingx) across software engineering, the web, and machine learning.",
    url: "/work",
  },
};

const SHOWN = new Set(SHOWCASE.map((project) => project.slug));
const MORE = WORK_ITEMS.filter((item) => !SHOWN.has(item.slug));

export default function WorkPage() {
  return (
    <>
      <h1 className="text-foreground">Work</h1>
      <p className="mt-2 text-pretty text-ink">
        Products, models and experiments across the web and machine learning.
      </p>

      <ul className="mt-14 space-y-14">
        {SHOWCASE.map((project, i) => (
          <li key={project.slug}>
            <ProjectCard project={project} priority={i === 0} />
          </li>
        ))}
      </ul>

      {MORE.length > 0 ? (
        <Section title="More projects">
          <ul className="space-y-5">
            {MORE.map((item) => (
              <li key={item.slug}>
                <TextLink href={item.href}>{item.name}</TextLink>
                <p className="mt-0.5 text-pretty text-ink">{item.blurb}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title="Side builds">
        <p className="-mt-2 mb-6 text-pretty text-ink">
          Tools I made for my own use, and systems I built to learn how they work.
        </p>
        <ul className="space-y-5">
          {SIDE_BUILDS.map((b) => (
            <li key={b.name}>
              <div className="flex items-baseline justify-between gap-4">
                <TextLink href={b.href}>{b.name}</TextLink>
                <span className="hidden font-mono text-[11px] text-ink sm:inline">{b.stack}</span>
              </div>
              <p className="mt-0.5 text-pretty text-ink">{b.line}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
