import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="text-5xl font-extrabold tracking-[-0.04em] text-[var(--fg)] md:text-7xl">
        Page not found.
      </h1>
      <p className="max-w-md text-pretty leading-relaxed text-[var(--muted)]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-medium text-[#0a0a0a] transition-colors duration-300 hover:bg-[#E53935] hover:text-white"
      >
        Back to home →
      </Link>
    </div>
  );
}