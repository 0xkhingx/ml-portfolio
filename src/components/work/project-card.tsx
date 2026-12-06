import Image from "next/image";
import Link from "next/link";
import type { Showcase } from "@/data/showcase";
import { LinkIcon } from "@/components/ui/text-link";

/** Icon, name, one line and a single framed screen. The whole card is the link. */
export function ProjectCard({ project, priority = false }: { project: Showcase; priority?: boolean }) {
  const shot = project.shots[0];
  const body = (
    <>
      <div className="flex items-baseline gap-3">
        {project.icon ? (
          <Image
            src={project.icon}
            alt=""
            width={20}
            height={20}
            className="relative top-[3px] size-5 shrink-0 rounded-[5px]"
          />
        ) : null}
        <h3 className="text-foreground">{project.name}</h3>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[13px] text-ink">
          {project.status ?? project.linkLabel}
          {project.href ? <LinkIcon name={project.external ? "external" : "arrow"} /> : null}
        </span>
      </div>
      <p className="mt-1 text-pretty text-ink">{project.line}</p>
      {shot ? (
        <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-xl bg-lilac/50 ring-1 ring-ink/10">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            priority={priority}
            sizes="(max-width: 680px) 100vw, 640px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
          />
        </div>
      ) : null}
    </>
  );

  if (!project.href) return body;

  const cls = "card-link group block";
  return project.external ? (
    <a href={project.href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={project.href} className={cls}>
      {body}
    </Link>
  );
}
