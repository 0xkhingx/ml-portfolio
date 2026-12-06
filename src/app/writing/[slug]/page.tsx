import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/ui/text-link";
import { ShareButtons } from "@/components/writing/share-buttons";
import { renderMarkdown } from "@/lib/markdown";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { formatMonth } from "@/lib/post-utils";

interface WritingPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: WritingPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getPostBySlug(slug);

  if (!result) {
    return {};
  }

  const path = `/writing/${result.post.slug}`;

  return {
    title: result.post.title,
    description: result.post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: result.post.title,
      description: result.post.description,
      url: path,
      publishedTime: result.post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: result.post.title,
      description: result.post.description,
    },
  };
}

export default async function WritingPostPage({
  params,
}: WritingPostPageProps) {
  const { slug } = await params;
  const result = getPostBySlug(slug);

  if (!result) {
    notFound();
  }

  const { post, body } = result;
  const html = await renderMarkdown(body);

  return (
    <article>
      <TextLink href="/writing" className="text-ink">All writing</TextLink>

      <h1 className="mt-8 text-pretty text-[1.375rem] font-semibold leading-snug text-foreground">
        {post.title}
      </h1>
      <p className="mt-2 text-[13px] text-ink">
        {formatMonth(post.date)} · {post.minutes} min read
      </p>

      <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      <ShareButtons title={post.title} />
    </article>
  );
}
