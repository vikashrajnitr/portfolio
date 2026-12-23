"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

// Uses Web3Forms (free, no backend). Get an access key at https://web3forms.com
// and set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local and in Vercel project settings.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!ACCESS_KEY) {
      // Fallback when the form isn't configured: open the visitor's mail client.
      const data = new FormData(form);
      const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `Portfolio contact from ${data.get("name")}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const input =
    "mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2.5 text-fg placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-surface p-6">
      {/* Honeypot field for bots */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Name
          <input name="name" required autoComplete="name" className={input} placeholder="Jane Doe" />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input name="email" type="email" required autoComplete="email" className={input} placeholder="jane@company.com" />
        </label>
      </div>
      <label className="block text-sm text-muted">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className={input}
          placeholder="Hi Vikash, we're hiring for an ML engineer role…"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent/90 disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden />
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" aria-live="polite" className="text-sm">
        {status === "sent" && <span className="text-accent-2">Thanks! Your message was sent. I&apos;ll get back to you soon.</span>}
        {status === "error" && (
          <span className="text-danger">
            Something went wrong. Please email me directly at {profile.email}.
          </span>
        )}
      </p>
    </form>
  );
}
