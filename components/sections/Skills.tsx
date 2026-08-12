"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SkillGroup } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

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

  return (
    <section className="border-t border-[var(--line)] py-24 md:py-36" aria-label="Skills">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
          Skills &amp; tools.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : gi * 0.1 }}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7 transition-colors duration-500 hover:border-[var(--accent)]/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {String(gi + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[var(--fg)]">{group.label}</h3>
              <ul className="mt-5 flex flex-col gap-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 text-sm leading-snug text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--fg)]"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 max-w-xl text-pretty text-sm leading-relaxed text-[var(--muted)]">
          {aiNote}
        </p>
      </div>
    </section>
  );
}