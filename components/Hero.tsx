import Link from "next/link";
import { ArrowRight, FileDown, MapPin } from "lucide-react";
import { metrics, profile, terminalLines } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./icons";
import { NetworkBackground } from "./NetworkBackground";
import { Terminal } from "./Terminal";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <NetworkBackground />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {profile.openToWork && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-2/30 bg-accent-2/10 px-3 py-1 font-mono text-xs text-accent-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
              </span>
              Open to AI/ML opportunities
            </p>
          )}
          <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-base text-accent md:text-lg">
            {profile.role} <span className="text-muted">·</span>{" "}
            <span className="text-fg/80">{profile.focus}</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent/90"
            >
              View projects <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent/60"
            >
              <FileDown className="size-4" aria-hidden /> Resume
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-md border border-border bg-surface p-2.5 text-muted transition hover:text-fg"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-md border border-border bg-surface p-2.5 text-muted transition hover:text-fg"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Terminal lines={terminalLines} />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-surface/90 p-5 backdrop-blur">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-2xl font-bold text-accent-2 md:text-3xl">{m.value}</dd>
              <dd className="mt-1 text-xs text-muted md:text-sm">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
