import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  ResumeIcon,
  XBrandIcon,
} from "@/icons/social";

const ICONS = {
  arrow: ArrowRightIcon,
  external: ArrowUpRightIcon,
  calendar: CalendarIcon,
  mail: MailIcon,
  resume: ResumeIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XBrandIcon,
};

export type LinkIconName = keyof typeof ICONS;

/** Small glyph that fades in beside a .text-link (or inside a .group) on hover/focus. */
export function LinkIcon({ name }: { name: LinkIconName }) {
  const Icon = ICONS[name];
  return <Icon className="link-icon" />;
}

function iconFor(href: string): LinkIconName {
  if (href.startsWith("mailto:")) return "mail";
  if (href.endsWith(".pdf")) return "resume";
  if (/^https?:\/\//.test(href)) return "external";
  return "arrow";
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  icon?: LinkIconName;
  className?: string;
}

/** Underlined link; external URLs and PDFs open in a new tab. */
export function TextLink({ href, children, icon, className = "" }: TextLinkProps) {
  const glyph = <LinkIcon name={icon ?? iconFor(href)} />;
  const cls = `text-link ${className}`;

  if (/^https?:\/\//.test(href) || href.endsWith(".pdf")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
        {glyph}
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {children}
        {glyph}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {glyph}
    </Link>
  );
}
