"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.76, 0, 0.24, 1] as const;

export function FeaturedWork({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="relative py-24 md:py-36" aria-label="Selected work">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="mt-6 text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--fg)]">
              Selected Work
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-[var(--muted)]">
            A selection of campaigns, product visuals and social-first creative
            work.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-32">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: EASE }}
            >
              <Link
                href={`/work/${project.slug}`}
                data-cursor="hover"
                className="group relative block"
                aria-label={`${project.brand} — view case study`}
              >
                <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">Project {project.number}</span>
                  <span className="h-px w-8 bg-[var(--line)]" />
                  <span>{project.year}</span>
                </div>

                <div
                  className={`relative mt-6 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] ${
                    i % 2 === 1 ? "md:ml-auto" : ""
                  }`}
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden sm:aspect-[21/9]"
                    style={{
                      background: `linear-gradient(135deg, ${project.accent}, #0b0b0b 85%)`,
                    }}
                  >
                    <div className="absolute inset-0 flex gap-3 p-3 md:gap-5 md:p-6">
                      {project.gallery.slice(0, 3).map((img, n) => (
                        <div
                          key={img.src}
                          className={`relative flex-1 overflow-hidden rounded-xl shadow-2xl shadow-black/40 ${
                            n === 2 ? "hidden sm:block" : ""
                          }`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(max-width: 640px) 50vw, 30vw"
                            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative flex flex-col gap-2 p-6 md:p-8">
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--muted)]">
                      {project.category}
                    </p>
                    <div className="flex items-end justify-between gap-6">
                      <h3 className="text-3xl font-extrabold tracking-[-0.02em] text-[var(--fg)] md:text-5xl">
                        {project.brand}
                      </h3>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--fg)] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#E53935] group-hover:bg-[#E53935]">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>

                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E53935] transition-all duration-700 group-hover:w-full" />
                </div>

                <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-[var(--muted)]">
                  {project.summary}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}