import type { ReactNode } from "react";

export function PageHeader({ label, title, desc, children }: { label: string; title: string; desc: string; children?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{label}</p>
        <h1 className="mt-1 text-4xl font-bold uppercase leading-none sm:text-5xl">{title}</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">{desc}</p>
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </header>
  );
}
