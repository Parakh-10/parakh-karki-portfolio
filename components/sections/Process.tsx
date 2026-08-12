"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ProcessStep } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Process({ process }: { process: ProcessStep[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);

  if (reduce) {
    return (
      <section className="py-24 md:py-36" aria-label="Process">        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <SectionLabel>Process</SectionLabel>
          <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
            How I work.
          </h2>
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <div key={step.index} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7">
                <span className="font-mono text-sm text-[var(--accent)]">{step.index}</span>
                <h3 className="mt-4 text-xl font-bold text-[var(--fg)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[320vh]" aria-label="Process">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
          <SectionLabel>Process</SectionLabel>
        </div>

        <motion.div style={{ x }} className="mt-10 flex w-max gap-6 px-6 md:gap-10 md:px-10">
          {process.map((step, i) => (
            <div
              key={step.index}
              className="flex h-[62vh] w-[82vw] flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 md:h-[60vh] md:w-[46vw] lg:w-[38vw] lg:p-12"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm text-[var(--accent)]">{step.index}</span>
                <span className="font-mono text-sm text-[var(--muted)]">
                  {String(i + 1).padStart(2, "0")} / 05
                </span>
              </div>
              <div>
                <h3 className="text-4xl font-extrabold tracking-[-0.03em] text-[var(--fg)] md:text-6xl">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-sm text-pretty leading-relaxed text-[var(--muted)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mx-auto mt-8 w-full max-w-[1440px] px-6 md:px-10">
          <div className="h-px w-full bg-[var(--line)]">
            <motion.div
              className="h-px bg-[var(--accent)]"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}