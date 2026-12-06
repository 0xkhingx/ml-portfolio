import { TextLink } from "@/components/ui/text-link";

export const metadata = {
  title: "Not Found",
};

export default function NotFound() {
  return (
    <>
      <h1 className="text-foreground">Page not found</h1>
      <p className="mt-2 text-pretty text-ink">
        This page doesn&rsquo;t exist. It may have moved, or the link is off.
      </p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <TextLink href="/">Home</TextLink>
        <TextLink href="/work">Work</TextLink>
        <TextLink href="/writing">Writing</TextLink>
      </p>
    </>
  );
}
