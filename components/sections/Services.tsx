"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChartColumn,
  Lightbulb,
  Megaphone,
  Palette,
  Share2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import type { Service } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { scrollTo } from "@/lib/scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

function iconFor(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("design")) return Palette;
  if (t.includes("advertis")) return Megaphone;
  if (t.includes("performance") || t.includes("analytic")) return ChartColumn;
  if (t.includes("content")) return CalendarDays;
  if (t.includes("creative")) return Lightbulb;
  if (t.includes("social")) return Share2;
  return Sparkles;
}

export function Services({ services }: { services: Service[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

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

        <ul className="mt-14 border-t border-[var(--line)] md:mt-20">
          {services.map((service, i) => {
            const open = active === i;
            const Icon = iconFor(service.title);
            return (
              <motion.li
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : i * 0.05 }}
                onMouseEnter={() => setActive(i)}
                className={`group relative border-b border-[var(--line)] transition-colors duration-500 ${
                  open ? "bg-[var(--card)]" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-[var(--accent)] transition-transform duration-500 ${
                    open ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`service-panel-${i}`}
                  onClick={() => setActive(i)}
                  className="flex w-full items-center gap-4 px-4 py-6 text-left md:gap-8 md:px-8 md:py-9"
                >
                  <span className="w-8 shrink-0 font-mono text-sm text-[var(--muted)] md:w-12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 text-[clamp(1.5rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] transition-all duration-500 ${
                      open
                        ? "text-[var(--fg)]"
                        : "text-[var(--muted)] group-hover:text-[var(--fg)]"
                    }`}
                  >
                    {service.title}
                  </span>
                  <span
                    className={`hidden h-12 w-12 shrink-0 place-items-center rounded-full border transition-all duration-500 sm:grid ${
                      open
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--line)] text-[var(--muted)]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--fg)] transition-transform duration-500 ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`service-panel-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-4 pb-8 text-pretty leading-relaxed text-[var(--muted)] md:px-8 md:pb-10 md:pl-[7rem] md:text-lg">
                        {service.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="text-lg font-semibold text-[var(--fg)] md:text-xl">
            Have a brand or campaign in mind?
          </p>
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </button>
        </div>
      </div>
    </section>
  );
}
