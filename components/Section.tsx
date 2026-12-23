export function Section({
  id,
  index,
  title,
  kicker,
  children,
}: {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal mb-12">
        <p className="font-mono text-sm text-accent">
          {index}. <span className="text-muted">{kicker ?? id}</span>
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
