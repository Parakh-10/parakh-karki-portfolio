import type { BrandLockup } from "@/lib/types";

export function Brands({ brands }: { brands: BrandLockup[] }) {
  const items = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-b border-[var(--line)]" aria-label="Brand experience">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 md:px-10 md:pt-28">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-[var(--accent)]" />
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
            Brand Experience
          </p>
        </div>
      </div>

      <div className="relative mt-10 flex overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track [&:hover]:[animation-play-state:paused]">
          {items.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="group mx-8 flex shrink-0 items-baseline gap-6 md:mx-14"
            >
              <span className="text-5xl font-extrabold tracking-[-0.03em] text-[var(--fg)] opacity-70 transition-all duration-500 group-hover:opacity-100 md:text-7xl">
                {brand.name}
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                {brand.descriptor}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}