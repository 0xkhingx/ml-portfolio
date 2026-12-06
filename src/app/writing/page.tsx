import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link";
import { getAllPosts } from "@/lib/posts";
import { getSubstackPosts } from "@/lib/substack";
import { formatDate, groupByYear } from "@/lib/post-utils";

export const metadata: Metadata = {
  title: "Writing",
};

export const revalidate = 3600;

interface Entry {
  key: string;
  title: string;
  date: string;
  description: string;
  minutes: number;
  href: string;
  external: boolean;
}

export default async function WritingPage() {
  const localPosts = getAllPosts();
  const substackPosts = await getSubstackPosts();

  const entries: Entry[] = [
    ...localPosts.map((post) => ({
      key: post.slug,
      title: post.title,
      date: post.date,
      description: post.description,
      minutes: post.minutes,
      href: `/writing/${post.slug}`,
      external: false,
    })),
    ...substackPosts.map((post) => ({
      key: post.url,
      title: post.title,
      date: post.date,
      description: post.description,
      minutes: post.minutes,
      href: post.url,
      external: true,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const groups = groupByYear(entries);

  return (
    <>
      <h1 className="text-foreground">Writing</h1>
      <p className="mt-2 text-pretty text-ink">
        Essays and notes on machine learning and building products.
      </p>

      {groups.length === 0 ? (
        <p className="mt-14 text-ink">Nothing published yet. The first pieces are in progress.</p>
      ) : (
        <div className="mt-14 space-y-12">
          {groups.map(([year, posts]) => (
            <section key={year} aria-label={year}>
              <h2 className="text-ink tabular-nums">{year}</h2>
              <ul className="mt-5 space-y-6">
                {posts.map((entry) => (
                  <li key={entry.key} className="grid gap-x-6 sm:grid-cols-[5rem_1fr]">
                    <span className="text-ink tabular-nums">{formatDate(entry.date)}</span>
                    <div>
                      <TextLink href={entry.href}>{entry.title}</TextLink>
                      <p className="mt-1 line-clamp-2 text-pretty text-ink">{entry.description}</p>
                      <p className="mt-1 text-[13px] text-ink">
                        {entry.minutes} min{entry.external ? " · Substack" : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
