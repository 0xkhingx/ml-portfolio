import Image from "next/image";
import type { ReactNode } from "react";
import { BookCallTrigger } from "@/components/booking/book-call";
import { HandNote } from "@/components/lab/hand-note";
import { LightCardEmbed } from "@/components/lab/light-card/light-card-embed";
import { LagosSunSticker, Sticker } from "@/components/lab/sticker";
import { WorkRows, type WorkRow } from "@/components/lab/work-rows";
import { Section } from "@/components/ui/section";
import { LinkIcon, TextLink } from "@/components/ui/text-link";
import { EXPERIENCE } from "@/data/experience";
import { getProjectBySlug } from "@/data/projects";
import { SHOWCASE } from "@/data/showcase";
import { EMAIL, RESUME_URL, SOCIALS } from "@/data/socials";
import { getAllPosts } from "@/lib/posts";
import { formatMonth } from "@/lib/post-utils";

const social = (label: string) => SOCIALS.find((s) => s.label === label)?.href ?? "#";
const shot = (slug: string, i: number) => SHOWCASE.find((p) => p.slug === slug)!.shots[i];

interface Experiment {
  name: string;
  href: string;
  linkLabel: string;
  role: string;
  year: string;
  stack: string;
  icon: string;
  blurb: string;
  /** Small pieces sit two to a row, below the full-width ones. */
  pair?: boolean;
  /** A screenshot, or the live thing itself when it runs on the page. */
  image?: { src: string; alt: string };
  demo?: ReactNode;
  /** Slapped on the screenshot's corners: top right, then bottom left. */
  stickers: [ReactNode, ReactNode];
  scribble: string;
}

/** Sticker numbers come straight from the repos' READMEs; the Lagos one is live. */
const EXPERIMENTS: Experiment[] = [
  {
    name: "Matchday",
    href: "/work/matchday",
    linkLabel: "case study",
    role: "ML engineering",
    year: "2026",
    stack: "xgboost · fastapi · next.js",
    icon: "/images/work/matchday/icon.svg",
    blurb:
      "Calls every fixture in Europe's top five leagues from pre-match signal only, no odds, then grades itself in public against the bookmaker, log-loss and all.",
    image: shot("matchday", 0),
    stickers: [
      <Sticker key="a" tone="mint" className="rotate-6">beats naive by 0.09 log-loss</Sticker>,
      <Sticker key="b" tone="lilac" className="-rotate-3">zero odds as input</Sticker>,
    ],
    scribble: "still loses to the bookie, and says so",
  },
  {
    name: "Solar System",
    href: "https://solar-system-three-swart.vercel.app",
    linkLabel: "live app",
    role: "Interactive tour",
    year: "2026",
    stack: "three.js · ephemeris",
    icon: "/images/work/solar-system/icon.svg",
    blurb:
      "A tour from the Big Bang down to the surface of eight worlds, with Earth lit by where the Sun really is right now.",
    image: shot("solar-system", 2),
    stickers: [
      <LagosSunSticker key="a" className="-rotate-6" />,
      <Sticker key="b" tone="coral" className="rotate-3">8 worlds to land on</Sticker>,
    ],
    scribble: "it knows what time it is",
  },
  {
    name: "Art Museum",
    pair: true,
    href: "https://art-museum-olive.vercel.app",
    linkLabel: "live app",
    role: "Spatial gallery",
    year: "2026",
    stack: "html · css · js",
    icon: "/images/work/art-museum/icon.svg",
    blurb:
      "A visionOS-style gallery in the browser: glass toolbars, a carousel of bent cards and a room behind them. Van Gogh, Monet and Hokusai, eight works each.",
    image: shot("art-museum", 0),
    stickers: [
      <Sticker key="a" tone="mint" className="rotate-3">24 public-domain works</Sticker>,
      <Sticker key="b" tone="amber" className="-rotate-6">no build step</Sticker>,
    ],
    scribble: "van gogh, quoted from his own letters",
  },
  {
    name: "Light card",
    pair: true,
    href: "https://github.com/0xkhingx/light-card",
    linkLabel: "code",
    role: "UI component",
    year: "2026",
    stack: "react · tailwind",
    icon: "/images/work/light-card/icon.svg",
    blurb:
      "A lighting-control card whose light follows the time of day, from a peach sunrise to a sleeping moon under stars. Play the day, or poke the sun.",
    demo: <LightCardEmbed />,
    stickers: [
      <Sticker key="a" tone="amber" className="rotate-6">runs on your clock</Sticker>,
      <Sticker key="b" tone="lilac" className="-rotate-3">poke it</Sticker>,
    ],
    scribble: "it sleeps at night, like it should",
  },
];

/** The rest of the work, as rows that unfold. Copy and screens come from the shared data files. */
const ROW_SLUGS = ["architektureart", "moodmix", "nigerian-lang-classifier", "mnist-nn-scratch", "firstpass", "kynigma", "attune"];

const ROWS: WorkRow[] = ROW_SLUGS.flatMap((slug) => {
  const show = SHOWCASE.find((p) => p.slug === slug);
  const project = getProjectBySlug(slug);
  if (!show && !project) return [];
  const cover = project?.cover ? { src: project.cover, alt: `${project.name} preview` } : undefined;
  return [
    {
      slug,
      name: show?.name ?? project!.name,
      role: project?.role ?? "Design engineering · web app",
      year: project?.year,
      line: show?.line ?? project!.description,
      href: project ? `/work/${slug}` : show!.href!,
      linkLabel: project ? "case study" : "live app",
      icon: show?.icon,
      image: show?.shots[0] ?? cover,
      status: show?.status ? "building" : project?.liveUrl || show?.external ? "live" : "code",
    },
  ];
});

/** Full width by default; paired pieces get a taller 4:5 frame so a screenshot and a live demo line up. */
function ExperimentItem({ x, pair = false }: { x: Experiment; pair?: boolean }) {
  const frame = `relative overflow-hidden rounded-xl ring-1 ring-white/10 ${pair ? "aspect-[4/5]" : "aspect-[16/10]"}`;
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-md bg-lilac ring-1 ring-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny local svg, no optimisation needed */}
          <img src={x.icon} alt="" className="h-4.5 w-4.5" />
        </span>
        <span className="font-medium text-foreground">{x.name}</span>
        <span className={pair ? "hidden" : "hidden text-ink sm:inline"}>{x.role}</span>
        <span className="ml-auto font-mono text-[12px] text-ink">{x.year}</span>
      </div>
      <p className={`mt-3 text-pretty text-ink ${pair ? "text-[15px]" : ""}`}>{x.blurb}</p>

      <figure className="mt-6">
        <div className="relative">
          {x.demo ? (
            <div className={frame}>{x.demo}</div>
          ) : x.image ? (
            <div className={frame}>
              <Image
                src={x.image.src}
                alt={x.image.alt}
                fill
                sizes={pair ? "(max-width: 640px) 100vw, 320px" : "(max-width: 680px) 100vw, 640px"}
                className={`object-cover ${pair ? "object-center" : "object-top"}`}
              />
            </div>
          ) : null}
          <div className="pointer-events-none absolute -right-2 -top-3 sm:-right-4">{x.stickers[0]}</div>
          <div className="pointer-events-none absolute -bottom-3 left-3 sm:-left-3">{x.stickers[1]}</div>
        </div>
        <figcaption className="mt-6 text-right">
          <HandNote>{x.scribble}</HandNote>
        </figcaption>
      </figure>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <TextLink href={x.href} className="text-[14px]">{x.linkLabel}</TextLink>
        <span className="font-mono text-[11px] text-ink">{x.stack}</span>
      </div>
    </>
  );
}

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <p className="font-mono text-[12px] uppercase tracking-wider text-ink">
        6.52°N 3.38°E · Lagos · UTC+1
      </p>

      <div className="mt-6 space-y-4 text-pretty text-ink">
        <h1 className="text-xl text-foreground sm:text-2xl">
          I build software for the web and machine learning.
        </h1>
        <p>
          I&rsquo;m Dre, 0xkhingx online. I take products from data and models
          through to the interface people use, and I like proving the model
          honest before I make it pretty. Right now I do bioinformatics and ML
          research at <span className="text-foreground">Obafemi Awolowo University</span>,
          and take on{" "}
          <TextLink href={social("contra")}>freelance work</TextLink>.
        </p>
        <p>
          I&rsquo;m on <TextLink href={social("github")} icon="github">GitHub</TextLink>,{" "}
          <TextLink href={social("linkedin")} icon="linkedin">LinkedIn</TextLink> and{" "}
          <TextLink href={social("x")} icon="x">X</TextLink>. You can{" "}
          <TextLink href={`mailto:${EMAIL}`}>email me</TextLink>,{" "}
          <BookCallTrigger className="text-link cursor-pointer">
            book a call
            <LinkIcon name="calendar" />
          </BookCallTrigger>{" "}
          or read my <TextLink href={RESUME_URL}>résumé</TextLink>.
        </p>
      </div>

      <Section title="experiments">
        <ul className="space-y-20">
          {EXPERIMENTS.filter((x) => !x.pair).map((x) => (
            <li key={x.name}>
              <ExperimentItem x={x} />
            </li>
          ))}
        </ul>
        <ul className="mt-20 grid gap-x-8 gap-y-20 sm:grid-cols-2">
          {EXPERIMENTS.filter((x) => x.pair).map((x) => (
            <li key={x.name}>
              <ExperimentItem x={x} pair />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="work">
        <WorkRows rows={ROWS} />
        <TextLink href="/work" className="mt-8 inline-block">All work and case studies</TextLink>
      </Section>

      <Section title="experience">
        <ul className="space-y-4">
          {EXPERIENCE.map((entry) => (
            <li key={entry.org} className="grid gap-x-6 sm:grid-cols-[8.5rem_1fr]">
              <span className="font-mono text-[13px] text-ink tabular-nums sm:pt-0.5">{entry.period}</span>
              <span>
                <span className="text-foreground">{entry.role}</span>
                <span className="block text-ink">
                  {entry.href ? <TextLink href={entry.href}>{entry.org}</TextLink> : entry.org}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {posts.length > 0 ? (
        <Section title="writing">
          <ul className="space-y-3">
            {posts.map((post) => (
              <li key={post.slug} className="grid gap-x-6 sm:grid-cols-[8.5rem_1fr]">
                <span className="font-mono text-[13px] text-ink tabular-nums sm:pt-0.5">{formatMonth(post.date)}</span>
                <span>
                  <TextLink href={`/writing/${post.slug}`}>{post.title}</TextLink>
                </span>
              </li>
            ))}
          </ul>
          <TextLink href="/writing" className="mt-6 inline-block">All writing</TextLink>
        </Section>
      ) : null}
    </>
  );
}
