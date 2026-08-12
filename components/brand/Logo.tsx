import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Parakh Karki — home">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card)]">
        <span className="text-sm font-extrabold tracking-tighter text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          PK
        </span>
        <span className="absolute bottom-1.5 left-1/2 h-0.5 w-4 -translate-x-1/2 bg-[var(--accent)]" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-[0.06em] text-[var(--fg)]">
            PARAKH KARKI
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
            Creative Marketing &amp; Social
          </span>
        </span>
      )}
    </Link>
  );
}