"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { scrollTo } from "@/lib/scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Services({ services }: { services: Service[] }) {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative py-24 md:py-36" aria-label="Services">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>What I do</SectionLabel>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
              Services
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-[var(--muted)]">
            Strategy, design and execution — everything a brand needs to move
            with clarity across social.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.button
              key={service.title}
              type="button"
              onClick={() => scrollTo("#contact")}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : (i % 3) * 0.08 }}
              className="group relative flex flex-col items-start gap-10 bg-[var(--bg)] p-8 text-left transition-colors duration-500 hover:bg-[var(--card)] md:p-10"
            >
              <div className="flex w-full items-start justify-between">
                <span className="font-mono text-sm text-[var(--muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--fg)] md:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-pretty leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>
              </div>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-full" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}