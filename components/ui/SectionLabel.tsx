import { Reveal } from "./Reveal";

export function SectionLabel({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
        <span className="h-px w-10 bg-[var(--accent)]" />
        {children}
      </span>
    </Reveal>
  );
}