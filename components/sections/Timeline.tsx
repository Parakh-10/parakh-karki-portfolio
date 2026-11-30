"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import type { ExperienceItem } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

/** First sentence becomes the lead; the rest become scannable bullets. */
function splitDescription(text: string) {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { lead: sentences[0] ?? text, bullets: sentences.slice(1, 6) };
}

export function Timeline({ experience }: { experience: ExperienceItem[] }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section className="border-y border-[var(--line)] bg-[var(--bg-2)] py-24 md:py-36" aria-label="Experience">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
          Where I&apos;ve worked.
        </h2>

        <div ref={trackRef} className="relative mt-14 max-w-6xl md:mt-20">
          <span className="absolute left-[19px] top-0 h-full w-px bg-[var(--line)]" />
          {!reduce && (
            <motion.span
              className="absolute left-[19px] top-0 h-full w-px origin-top bg-[var(--accent)]"
              style={{ scaleY: lineScale }}
            />
          )}

          <div className="flex flex-col gap-10 md:gap-14">
            {experience.map((item, i) => {
              const [name, place] = item.company.split(" · ");
              const current = /present/i.test(item.period);
              const { lead, bullets } = splitDescription(item.description);
              return (
                <motion.div
                  key={`${item.company}-${item.period}`}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: EASE, delay: reduce ? 0 : i * 0.05 }}
                  className="relative pl-14 md:pl-20"
                >
                  <span className="absolute left-0 top-7 grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-2)] text-sm font-extrabold text-[var(--accent)]">
                    {name.trim().charAt(0)}
                  </span>

                  <article className="group rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/50 md:p-9">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
                          {item.role}
                        </h3>
                        <p className="mt-2 text-base font-semibold text-[var(--accent)]">
                          {name}
                          {place && (
                            <span className="font-medium text-[var(--muted)]"> · {place}</span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {current && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)]/12 px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                            </span>
                            Current
                          </span>
                        )}
                        <span className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-[var(--fg)]">
                      {lead}
                    </p>

                    {bullets.length > 0 && (
                      <ul className="mt-5 grid max-w-3xl gap-3">
                        {bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-pretty leading-relaxed text-[var(--muted)]">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.tags && item.tags.length > 0 && (
                      <ul className="mt-7 flex flex-wrap gap-2 border-t border-[var(--line)] pt-6">
                        {item.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-[var(--bg-2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)]"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
