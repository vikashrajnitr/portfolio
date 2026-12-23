import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Tag } from "@/components/Section";
import { getProject, projects } from "@/lib/content";
import { projectBodies } from "@/lib/mdx-loaders";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const load = projectBodies[slug];
  if (!project || !load) notFound();
  const { default: Body } = await load();

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:pt-36">
      <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden /> All projects
      </Link>
      <p className="mt-8 font-mono text-sm text-accent-2">
        {project.kind === "Work" ? "// work project · case study" : "// project · case study"}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg md:text-4xl">{project.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      {(project.github || project.demo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm text-fg hover:border-accent/60"
            >
              <GithubIcon className="size-4" /> Source
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm text-fg hover:border-accent/60"
            >
              <ExternalLink className="size-4" aria-hidden /> Live demo
            </a>
          )}
        </div>
      )}
      <hr className="my-10 border-border" />
      <div className="prose-dark">
        <Body />
      </div>
      <hr className="my-12 border-border" />
      <Link href="/#contact" className="text-accent hover:underline">
        Interested in this work? Let&apos;s talk →
      </Link>
    </article>
  );
}
