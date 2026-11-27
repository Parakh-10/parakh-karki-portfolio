"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

export function Gallery({
  galleryItems,
  categories,
  firstProjectSlug,
}: {
  galleryItems: GalleryItem[];
  categories: string[];
  firstProjectSlug: string;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("All");

  const items =
    active === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.categories.includes(active));

  const brandOf = (item: GalleryItem) => {
    if (item.brand) return item.brand;
    const alt = item.alt.toLowerCase();
    if (alt.includes("nawon")) return "NAWON";
    if (alt.includes("3 sisters") || alt.includes("three sisters")) return "3 SISTERS";
    if (alt.includes("superchef")) return "SUPERCHEF";
    if (alt.includes("british color")) return "BRITISH COLOR";
    if (alt.includes("color bucket")) return "BRITISH COLOR";
    return "";
  };

  return (
    <section id="gallery" className="border-t border-[var(--line)] bg-[var(--bg-2)] py-24 md:py-36" aria-label="Portfolio gallery">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Gallery</SectionLabel>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
              Work in the wild.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                  active === cat
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={active}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.src}
                layout={reduce ? false : true}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[var(--line)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    {brandOf(item)}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/70">
                    {item.categories[0]}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--line)] pt-8 md:flex-row md:items-center">
          <p className="text-sm text-[var(--muted)]">
            Every visual keeps the product, label and branding exactly as
            produced.
          </p>
          <a
            href={`/work/${firstProjectSlug}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--fg)] transition-colors duration-300 hover:text-[var(--accent)]"
          >
            See full case studies
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}