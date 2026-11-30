"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChartColumn, Layers, Palette, Sparkles, Target, type LucideIcon } from "lucide-react";
import type { SkillGroup } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

function iconFor(label: string, index: number): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes("creative") || l.includes("design")) return Palette;
  if (l.includes("analytic") || l.includes("digital")) return ChartColumn;
  if (l.includes("marketing") || l.includes("strategy")) return Target;
  return [Layers, Target, Palette][index % 3];
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="relative flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`marquee-track [animation-duration:60s] [&:hover]:[animation-play-state:paused] ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        {loop.map((item, i) => (
          <div key={`${item}-${i}`} className="flex shrink-0 items-center">
            <span
              className={`px-6 text-[clamp(2rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] md:px-10 ${
                i % 2 === 0 ? "text-[var(--fg)] opacity-90" : "text-stroke"
              }`}
            >
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[var(--accent)]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills({
  skillGroups,
  aiNote,
  eyebrow,
}: {
  skillGroups: SkillGroup[];
  aiNote: string;
  eyebrow: string;
}) {
  const reduce = useReducedMotion();
  const all = skillGroups.flatMap((g) => g.skills);
  const half = Math.ceil(all.length / 2);
  const rowA = all.slice(0, half);
  const rowB = all.slice(half);

  return (
    <section className="overflow-hidden border-t border-[var(--line)] py-24 md:py-36" aria-label="Skills">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
          Skills &amp; tools.
        </h2>
      </div>

      <div className="mt-14 flex flex-col gap-2 md:mt-20" aria-hidden="true">
        <MarqueeRow items={rowA} />
        <MarqueeRow items={rowB} reverse />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mt-16 grid grid-cols-1 gap-5 md:mt-24 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const Icon = iconFor(group.label, gi);
            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : gi * 0.1 }}
                className="group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 transition-colors duration-500 hover:border-[var(--accent)]/50 md:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-[0.14]"
                />
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)]/12 text-[var(--accent)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-extrabold tracking-[-0.02em] text-[var(--fg)]">
                  {group.label}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill, si) => (
                    <motion.li
                      key={skill}
                      initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease: EASE, delay: 0.2 + si * 0.04 }}
                      className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-4 rounded-3xl border border-[var(--line)] border-l-[3px] border-l-[var(--accent)] bg-[var(--card)] p-6 md:p-8">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
          <p className="max-w-3xl text-pretty leading-relaxed text-[var(--muted)]">{aiNote}</p>
        </div>
      </div>
    </section>
  );
}
