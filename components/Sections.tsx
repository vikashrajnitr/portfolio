import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { about, education, experience, skills } from "@/data/profile";
import { formatDate, posts, projects } from "@/lib/content";
import { GithubIcon } from "./icons";
import { Section, Tag } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" title="ML that has to work on real traffic">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="reveal h-fit rounded-xl border border-border bg-surface p-6">
          <h3 className="flex items-center gap-2 font-mono text-sm text-accent">
            <Sparkles className="size-4" aria-hidden /> currently_working_on
          </h3>
          <ul className="mt-4 space-y-3">
            {about.currently.map((c) => (
              <li key={c} className="flex gap-3 text-fg/90">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="02" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {experience.map((job) => (
          <li key={job.company} className="reveal relative">
            <span className="absolute -left-[41px] top-1 flex size-5 items-center justify-center rounded-full border border-accent/60 bg-bg">
              <Briefcase className="size-2.5 text-accent" aria-hidden />
            </span>
            <div className="rounded-xl border border-border bg-surface p-6 transition hover:border-accent/40">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-fg">
                  {job.role} <span className="text-accent">@ {job.company}</span>
                </h3>
                <span className="font-mono text-sm text-muted">{job.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {job.team ? `${job.team} · ` : ""}
                {job.location}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt.slice(0, 32)} className="flex gap-3 leading-relaxed text-fg/85">
                    <span className="mt-1 font-mono text-accent" aria-hidden>▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="03" title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((p) => p.featured)
          .map((p) => (
            <article
              key={p.slug}
              className="reveal group relative flex flex-col rounded-xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent-2">{p.kind === "Work" ? "// work" : "// project"}</span>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} on GitHub`}
                    className="relative z-10 text-muted hover:text-fg"
                  >
                    <GithubIcon className="size-4" />
                  </a>
                )}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-fg">
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted/70">Problem</dt>
                  <dd className="text-fg/85">{p.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted/70">Result</dt>
                  <dd className="text-accent-2">{p.result}</dd>
                </div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {p.tags.slice(0, 4).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
                Read case study
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </article>
          ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="04" title="Toolbox">
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((s, i) => (
          <div
            key={s.group}
            className={`reveal rounded-xl border border-border bg-surface p-6 ${i === 0 ? "md:col-span-2" : ""}`}
          >
            <h3 className="font-mono text-sm text-accent">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <li
                  key={it}
                  className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-sm text-fg/85 transition hover:border-accent/50 hover:text-fg"
                >
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Writing() {
  return (
    <Section id="writing" index="05" title="Writing">
      <div className="space-y-4">
        {posts.slice(0, 3).map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="reveal group block rounded-xl border border-border bg-surface p-6 transition hover:border-accent/50"
          >
            <p className="font-mono text-xs text-muted">
              {formatDate(post.date)} · {post.readingTime}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-fg group-hover:text-accent">{post.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{post.summary}</p>
          </Link>
        ))}
        <Link href="/blog" className="reveal inline-flex items-center gap-1 text-sm font-medium text-accent">
          All posts <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="06" title="Education">
      <div className="reveal flex flex-col gap-6 rounded-xl border border-border bg-surface p-6 md:flex-row md:items-start">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-accent/10">
          <GraduationCap className="size-6 text-accent" aria-hidden />
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-fg">{education.school}</h3>
            <span className="font-mono text-sm text-muted">{education.period}</span>
          </div>
          <p className="mt-1 text-fg/85">{education.degree}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {education.showCgpa && <Tag>CGPA {education.cgpa}</Tag>}
            {education.highlights.map((h) => (
              <Tag key={h}>{h}</Tag>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            <span className="text-fg/70">Core coursework:</span> {education.coursework.join(" · ")}
          </p>
        </div>
      </div>
    </Section>
  );
}
