import Image from "next/image";
import { BookCallTrigger } from "@/components/booking/book-call";
import { Section } from "@/components/ui/section";
import { LinkIcon, TextLink } from "@/components/ui/text-link";
import { EXPERIENCE } from "@/data/experience";
import { SHOWCASE } from "@/data/showcase";
import { EMAIL, RESUME_URL, SOCIALS } from "@/data/socials";
import { getAllPosts } from "@/lib/posts";
import { formatMonth } from "@/lib/post-utils";

const social = (label: string) => SOCIALS.find((s) => s.label === label)?.href ?? "#";

/** One telling screen per product, shown apart from the list: [slug, shot index]. */
const SCREENS: [string, number][] = [
  ["matchday", 3],
  ["architektureart", 2],
  ["solar-system", 2],
  ["moodmix", 1],
  ["kynigma", 0],
  ["attune", 0],
];

const screens = SCREENS.flatMap(([slug, i]) => {
  const project = SHOWCASE.find((p) => p.slug === slug);
  const shot = project?.shots[i];
  return project && shot ? [{ project, shot }] : [];
});

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <div className="space-y-4 text-pretty text-foreground">
        <h1>I build software for the web and machine learning.</h1>
        <p>
          I&rsquo;m Dre, 0xkhingx online. I take products from data and models
          through to the interface people use, most recently{" "}
          <TextLink href="/work/matchday">Matchday</TextLink>, football
          predictions benchmarked in public against the bookmaker. Right now I
          do bioinformatics and ML research at Obafemi Awolowo University, and
          take on freelance work.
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

      <Section title="Work">
        <ul className="space-y-6">
          {SHOWCASE.map((project) => (
            <li key={project.slug}>
              <div className="flex items-baseline justify-between gap-4">
                {project.href ? (
                  <TextLink href={project.href}>{project.name}</TextLink>
                ) : (
                  <span className="text-foreground">{project.name}</span>
                )}
                {project.status ? (
                  <span className="shrink-0 text-[13px] text-ink">{project.status}</span>
                ) : null}
              </div>
              <p className="mt-0.5 text-pretty text-ink">{project.line}</p>
            </li>
          ))}
        </ul>
        <TextLink href="/work" className="mt-8 inline-block">All work and case studies</TextLink>
      </Section>

      <Section title="Experience">
        <ul className="space-y-4">
          {EXPERIENCE.map((entry) => (
            <li key={entry.org} className="grid gap-x-6 sm:grid-cols-[8.5rem_1fr]">
              <span className="text-ink tabular-nums">{entry.period}</span>
              <span>
                <span className="text-foreground">{entry.role}</span>
                <span className="block text-ink">{entry.org}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {posts.length > 0 ? (
        <Section title="Writing">
          <ul className="space-y-3">
            {posts.map((post) => (
              <li key={post.slug} className="grid gap-x-6 sm:grid-cols-[8.5rem_1fr]">
                <span className="text-ink tabular-nums">{formatMonth(post.date)}</span>
                <span>
                  <TextLink href={`/writing/${post.slug}`}>{post.title}</TextLink>
                </span>
              </li>
            ))}
          </ul>
          <TextLink href="/writing" className="mt-6 inline-block">All writing</TextLink>
        </Section>
      ) : null}

      <Section title="Screens">
        <div className="space-y-12">
          {screens.map(({ project, shot }) => (
            <figure key={shot.src}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-lilac/50 ring-1 ring-ink/10">
                {/* The caption describes the screen, so the image itself stays decorative. */}
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  sizes="(max-width: 680px) 100vw, 640px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-pretty text-[13px] text-ink">
                <span className="text-foreground">{project.name}</span> · {shot.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
