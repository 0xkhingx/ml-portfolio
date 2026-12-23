import { BookCallTrigger } from "@/components/booking/book-call";
import { LagosTime } from "@/components/lab/lagos-time";
import { LinkIcon, TextLink, type LinkIconName } from "@/components/ui/text-link";
import { EMAIL, SOCIALS } from "@/data/socials";

const BRAND_ICONS: string[] = ["github", "linkedin", "x"];
const FOOTER_SOCIALS = SOCIALS.filter((link) =>
  [...BRAND_ICONS, "contra"].includes(link.label),
);

export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="mt-24 scroll-mt-8 sm:mt-28">
      <h2 id="contact-heading" className="-rotate-1 font-hand text-[22px] leading-none text-foreground">elsewhere</h2>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>
        <BookCallTrigger className="text-link cursor-pointer">
          book a call
          <LinkIcon name="calendar" />
        </BookCallTrigger>
        {FOOTER_SOCIALS.map((link) => (
          <TextLink key={link.label} href={link.href} icon={BRAND_ICONS.includes(link.label) ? (link.label as LinkIconName) : undefined}>
            {link.label}
          </TextLink>
        ))}
      </p>
      <LagosTime />
      <p className="mt-10 text-[13px] text-ink">
        © {new Date().getFullYear()} Oluwadamilare Ogundele
      </p>
    </footer>
  );
}
