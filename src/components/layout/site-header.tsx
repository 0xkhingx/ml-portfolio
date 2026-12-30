"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { RESUME_URL } from "@/data/socials";

const NAV = [
  { label: "work", href: "/work" },
  { label: "playbook", href: "/playbook" },
  { label: "writing", href: "/writing" },
];

const navLink =
  "transition-colors duration-200 hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex flex-col items-start gap-5 sm:flex-row sm:justify-between sm:gap-6">
      <Link
        href="/"
        aria-label="Dre, home"
        className="flex items-center gap-3 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <Logo className="h-8 w-auto shrink-0 text-foreground" />
        <span className="leading-tight">
          <span className="block text-foreground">Dre</span>
          <span className="block text-ink">Software engineer, Lagos</span>
        </span>
      </Link>
      <nav aria-label="Primary" className="flex gap-4 pt-0.5 text-ink sm:gap-5">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`${navLink} ${active ? "text-foreground" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className={navLink}>
          résumé
        </a>
      </nav>
    </header>
  );
}
