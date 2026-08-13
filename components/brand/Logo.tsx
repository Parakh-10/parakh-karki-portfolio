import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="Parakh Karki — home"
    >
      <Image
        src="/logo.png"
        alt="Parakh Karki"
        width={40}
        height={40}
        className="h-10 w-10 object-contain"
        priority
      />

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