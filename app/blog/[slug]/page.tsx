import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Tag } from "@/components/Section";
import { profile } from "@/data/profile";
import { formatDate, getPost, posts } from "@/lib/content";
import { postBodies } from "@/lib/mdx-loaders";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.summary, type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  const load = postBodies[slug];
  if (!post || !load) notFound();
  const { default: Body } = await load();

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:pt-36">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> All posts
      </Link>
      <p className="mt-8 font-mono text-sm text-muted">
        {formatDate(post.date)} · {post.readingTime} · {profile.name}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg md:text-4xl">{post.title}</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <hr className="my-10 border-border" />
      <div className="prose-dark">
        <Body />
      </div>
    </article>
  );
}
