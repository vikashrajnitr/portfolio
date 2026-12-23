// Simple left-to-right architecture diagram used inside MDX case studies.
export function Pipeline({ steps, caption }: { steps: { title: string; detail?: string }[]; caption?: string }) {
  return (
    <figure className="not-prose my-8">
      <ol className="flex list-none! flex-col gap-3 pl-0! md:flex-row md:items-stretch">
        {steps.map((s, i) => (
          <li key={s.title} className="m-0! flex flex-1 items-center gap-3 md:flex-col md:items-stretch">
            <div className="flex-1 rounded-lg border border-border bg-surface p-3">
              <div className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1 text-sm font-semibold text-fg">{s.title}</div>
              {s.detail && <div className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</div>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="text-accent md:hidden">↓</span>
            )}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Metrics({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="my-8 grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((m) => (
        <div key={m.label} className="rounded-lg border border-border bg-surface p-4">
          <div className="font-mono text-xl font-bold text-accent-2">{m.value}</div>
          <div className="mt-1 text-xs text-muted">{m.label}</div>
        </div>
      ))}
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg border border-accent/30 bg-accent/5 p-4 text-sm text-fg">{children}</div>
  );
}
