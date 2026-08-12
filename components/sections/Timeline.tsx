"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { ExperienceItem } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Timeline({ experience }: { experience: ExperienceItem[] }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
  });

  return (
    <section className="border-y border-[var(--line)] bg-[var(--bg-2)] py-24 md:py-36" aria-label="Experience">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
          Where I&apos;ve worked.
        </h2>

        <div ref={trackRef} className="relative mt-16 max-w-3xl">
          {!reduce && (
            <span className="absolute left-[7px] top-0 h-full w-px bg-[var(--line)]" />
          )}
          {!reduce && (
            <motion.span
              className="absolute left-[7px] top-0 h-full w-px bg-[var(--accent)]"
              style={{ scaleY: lineScale }}
            />
          )}

          <div className="flex flex-col gap-14">
            {experience.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                className="relative pl-10"
              >
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[var(--accent)] bg-[var(--bg-2)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--accent)]">
                  {item.company}
                </p>
                <p className="mt-4 max-w-xl text-pretty leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}