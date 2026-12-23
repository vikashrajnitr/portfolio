import type { Metadata } from "next";
import Link from "next/link";
import { Tag } from "@/components/Section";
import { formatDate, posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on applied machine learning, network security, LLM agents and RAG.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:pt-36">
      <p className="font-mono text-sm text-accent">~/writing</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg md:text-4xl">Writing</h1>
      <p className="mt-4 text-lg text-muted">
        Notes on applied ML, network security, LLM agents and RAG: what worked, what didn&apos;t, and why.
      </p>
      <ul className="mt-12 space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-xl border border-border bg-surface p-6 transition hover:border-accent/50"
            >
              <p className="font-mono text-xs text-muted">
                {formatDate(post.date)} · {post.readingTime}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-fg group-hover:text-accent">{post.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{post.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
