import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Section } from "./Section";

export function Contact() {
  const channels = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: <Mail className="size-5" aria-hidden /> },
    { href: profile.socials.linkedin, label: "linkedin.com/in/vikash-raj", icon: <LinkedinIcon /> },
    { href: profile.socials.github, label: "github.com/vikashrajnitr", icon: <GithubIcon /> },
  ];

  return (
    <Section id="contact" index="07" title="Let's talk">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="reveal">
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m open to AI/ML engineering roles, especially work on applied ML, LLM agents and RAG, or
            security analytics. The fastest way to reach me is the form or email. I usually reply within a day.
          </p>
          <ul className="mt-8 space-y-3">
            {channels.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-3 text-fg/85 transition hover:text-accent"
                >
                  <span className="text-accent">{c.icon}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
