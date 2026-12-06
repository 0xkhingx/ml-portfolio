import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/ui/text-link";
import {
  JsonLd,
  breadcrumbJsonLd,
  getSiteUrl,
  projectJsonLd,
} from "@/components/seo/json-ld";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const path = `/work/${project.slug}`;

  return {
    title: project.tagline
      ? `${project.name} · ${project.tagline}`
      : project.name,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      title: `${project.name} · 0xkhingx`,
      description: project.summary,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} · 0xkhingx`,
      description: project.summary,
    },
  };
}

/**
 * Narrative index → gallery indices: which screenshots sit under which
 * part of the story. Sections without an entry are text only.
 */
const NARRATIVE_VISUALS: Record<string, Record<number, number[]>> = {
  matchday: { 2: [3], 4: [0, 1, 2] },
  architektureart: { 2: [1], 3: [2] },
  firstpass: { 1: [0], 2: [1] },
  kynigma: { 0: [0], 1: [1], 2: [2] },
};

function Shot({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        sizes="(max-width: 680px) 100vw, 640px"
        className="h-auto w-full rounded-xl bg-lilac/50 ring-1 ring-ink/10"
      />
      {caption ? (
        <figcaption className="mt-3 text-[13px] text-ink">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/work/${project.slug}`;

  const narrative =
    project.narrative && project.narrative.length > 0
      ? project.narrative
      : [
          { heading: "The problem", body: project.challenge },
          { heading: "The approach", body: project.approach },
        ];

  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const facts = [project.role, project.year, project.stack.join(", ")].filter(
    Boolean,
  );

  return (
    <article>
      <JsonLd
        data={[
          projectJsonLd({
            siteUrl,
            pageUrl,
            name: project.name,
            summary: project.summary,
            stack: project.stack,
            codeUrl: project.href,
            liveUrl: project.liveUrl,
          }),
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.name, path: `/work/${project.slug}` },
          ]),
        ]}
      />

      <TextLink href="/work" className="text-ink">All work</TextLink>

      <h1 className="mt-8 text-[1.375rem] font-semibold leading-snug text-foreground">
        {project.name}
      </h1>
      {project.tagline ? (
        <p className="mt-2 text-pretty text-ink">{project.tagline}</p>
      ) : null}

      <p className="mt-6 text-[13px] text-ink">{facts.join(" · ")}</p>
      {project.liveUrl || project.href ? (
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {project.liveUrl ? <TextLink href={project.liveUrl}>Visit site</TextLink> : null}
          {project.href ? <TextLink href={project.href} icon="github">Source</TextLink> : null}
        </p>
      ) : null}

      {project.cover ? (
        <div className="mt-10">
          <Shot src={project.cover} alt={`${project.name} product preview`} priority />
        </div>
      ) : null}

      <div className="mt-16 space-y-14">
        {narrative.map((block, index) => {
          const visuals = (NARRATIVE_VISUALS[project.slug]?.[index] ?? [])
            .map((i) => project.gallery?.[i])
            .filter((visual) => visual !== undefined);

          return (
            <section key={block.heading} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`} className="font-semibold text-foreground">
                {block.heading}
              </h2>
              <p className="mt-2 text-pretty text-foreground">{block.body}</p>
              {visuals.length > 0 ? (
                <div className="mt-8 space-y-8">
                  {visuals.map((visual) => (
                    <Shot
                      key={visual.src}
                      src={visual.src}
                      alt={visual.alt}
                      caption={visual.caption}
                    />
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}

        <section aria-labelledby="result">
          <h2 id="result" className="font-semibold text-foreground">
            Where it landed
          </h2>
          <p className="mt-2 text-pretty text-foreground">{project.outcome}</p>
          {project.reflection ? (
            <p className="mt-4 text-pretty text-ink">{project.reflection}</p>
          ) : null}
          {project.relatedPost ? (
            <p className="mt-6 text-ink">
              I wrote about it:{" "}
              <TextLink href={project.relatedPost.href}>{project.relatedPost.title}</TextLink>
            </p>
          ) : null}
        </section>
      </div>

      <p className="mt-20 text-ink">
        Next:{" "}
        <TextLink href={`/work/${nextProject.slug}`}>{nextProject.name}</TextLink>
      </p>
    </article>
  );
}
