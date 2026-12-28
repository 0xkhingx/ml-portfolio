import Image from "next/image";
import Link from "next/link";
import { BookCallTrigger } from "@/components/booking/book-call";
import { LightCardEmbed } from "@/components/lab/light-card/light-card-embed";
import { Marquee } from "@/components/lab/marquee";
import { WorkRows, type WorkLink, type WorkRow } from "@/components/lab/work-rows";
import { Section } from "@/components/ui/section";
import { LinkIcon, TextLink } from "@/components/ui/text-link";
import { EXPERIENCE } from "@/data/experience";
import { getProjectBySlug } from "@/data/projects";
import { SHOWCASE, type Showcase } from "@/data/showcase";
import { EMAIL, RESUME_URL, SOCIALS } from "@/data/socials";
import { getAllPosts } from "@/lib/posts";
import { formatMonth } from "@/lib/post-utils";

const social = (label: string) => SOCIALS.find((s) => s.label === label)?.href ?? "#";

/** The write-up, plus the live site when there is one. */
const projectLinks = (slug: string): WorkLink[] => {
  const live = getProjectBySlug(slug)?.liveUrl;
  return [
    { label: "case study", href: `/work/${slug}` },
    ...(live ? [{ label: "live site", href: live }] : []),
  ];
};

/** The moving strip, in order. Names, screens and links come from SHOWCASE. */
const FEATURES = ["moodmix", "matchday", "architektureart", "solar-system"].map(
  (slug) => SHOWCASE.find((p) => p.slug === slug)!,
);
/** Solar System opens on Earth, its best screen; the rest use their first. */
const FEATURE_SHOT: Record<string, number> = { "solar-system": 2 };

/** The rest of the work, as rows that unfold: slug, then what it does in a few words. */
const ROW_ITEMS: [slug: string, what: string][] = [
  ["yggdrasil", "grows any topic into a tree of lessons"],
  ["nigerian-lang-classifier", "spots Yoruba, Igbo, Hausa or Pidgin"],
  ["kynigma", "the site for a two-person studio"],
  ["art-museum", "a gallery room in your browser"],
  ["attune", "ear training, a few minutes a day"],
  ["firstpass", "a first review on pull requests"],
  ["mnist-nn-scratch", "reads handwritten digits in plain NumPy"],
];

const ROWS: WorkRow[] = [
  ...ROW_ITEMS.flatMap(([slug, what]): WorkRow[] => {
    const show = SHOWCASE.find((p) => p.slug === slug);
    const project = getProjectBySlug(slug);
    if (!show && !project) return [];
    const cover = project?.cover ? { src: project.cover, alt: `${project.name} preview` } : undefined;
    return [
      {
        slug,
        what,
        name: show?.name ?? project!.name,
        role: project?.role ?? show?.role ?? "Design engineering · web app",
        year: project?.year,
        line: show?.line ?? project!.description,
        links: project ? projectLinks(slug) : [{ label: "live site", href: show!.href! }],
        image: show?.shots[0] ?? cover,
        status: show?.status ? "building" : project?.liveUrl || show?.external ? "live" : "code",
      },
    ];
  }),
  {
    slug: "light-card",
    what: "a lamp that follows your clock",
    name: "Light card",
    role: "UI component",
    year: "2026",
    line: "A lighting-control card whose light follows the time of day, from a peach sunrise to a sleeping moon under stars. Play the day, or poke the sun.",
    links: [{ label: "code", href: "https://github.com/0xkhingx/light-card" }],
    icon: "/images/work/light-card/icon.svg",
    demo: <LightCardEmbed />,
    status: "code",
  },
];

/** Just a screen and a name; the whole card is the link. */
function FeatureCard({ project, copy = false }: { project: Showcase; copy?: boolean }) {
  const image = project.shots[FEATURE_SHOT[project.slug] ?? 0];
  return (
    <Link
      href={project.href!}
      target={project.external ? "_blank" : undefined}
      rel={project.external ? "noreferrer" : undefined}
      tabIndex={copy ? -1 : undefined}
      className="card-link block rounded-xl"
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/10">
        <Image src={image.src} alt="" fill sizes="300px" className="object-cover object-top" />
      </span>
      <span className="mt-3 flex items-center gap-1.5 text-[15px] text-foreground">
        {project.name}
        <LinkIcon name={project.external ? "external" : "arrow"} />
      </span>
    </Link>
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
          honest before I make it pretty. Right now I&rsquo;m a frontend engineering
          intern at <TextLink href="https://nannoy.com">Nannoy</TextLink>, do
          bioinformatics and ML research at{" "}
          <span className="text-foreground">Obafemi Awolowo University</span>,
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

      <Section title="work">
        <Marquee
          label="Featured work"
          cards={FEATURES.map((x) => <FeatureCard key={x.slug} project={x} />)}
          copies={FEATURES.map((x) => <FeatureCard key={x.slug} project={x} copy />)}
        />
        <div className="mt-14">
          <WorkRows rows={ROWS} />
        </div>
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
