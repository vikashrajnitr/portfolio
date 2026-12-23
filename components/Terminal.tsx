"use client";

import { useEffect, useState } from "react";

// Types out lines like a terminal session. Renders full text for reduced motion.
export function Terminal({ lines }: { lines: string[] }) {
  const full = lines.join("\n");
  const [count, setCount] = useState(0);
  const done = count >= full.length;

  useEffect(() => {
    // Reduced motion: reveal everything on the first tick instead of typing.
    const step = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? full.length : 1;
    let i = 0;
    const id = setInterval(() => {
      i = Math.min(i + step, full.length);
      setCount(i);
      if (i >= full.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [full]);

  const shown = full.slice(0, count);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-surface/80 shadow-2xl shadow-accent/5 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#f87171]/80" />
        <span className="size-2.5 rounded-full bg-[#fbbf24]/80" />
        <span className="size-2.5 rounded-full bg-[#34d399]/80" />
        <span className="ml-2 font-mono text-xs text-muted">vikash@r-and-d: ~</span>
      </div>
      {/* Screen readers get the full text immediately */}
      <p className="sr-only">{full}</p>
      <pre aria-hidden className="min-h-[7.5rem] whitespace-pre-wrap p-4 font-mono text-[13px] leading-6">
        {shown.split("\n").map((line, i) => (
          <span key={i} className={line.startsWith("$") ? "text-accent-2" : "text-fg/90"}>
            {line}
            {"\n"}
          </span>
        ))}
        <span className={`inline-block h-4 w-2 translate-y-0.5 bg-accent ${done ? "cursor-blink" : ""}`} />
      </pre>
    </div>
  );
}
