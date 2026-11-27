"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "From reach to action" chart data.
 * Values are the reported 6-month results; `value` drives the bar length.
 */
const ACTION_BARS = [
  { label: "Profile visits", value: 11900, display: "11.9K+" },
  { label: "Content interactions", value: 9800, display: "9.8K+" },
  { label: "Website visits", value: 8300, display: "8.3K+" },
  { label: "Link clicks", value: 6900, display: "6.9K+" },
  { label: "New followers", value: 1087, display: "1,087+" },
];

/** Animates a display string like "800K+", "$0.004" or "2+" from 0. */
function AnimatedValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const match = value.match(/^(\D*)([\d.,]+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr.replace(/,/g, ""));
    if (Number.isNaN(target)) return;
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setDisplay(`${prefix}${v.toFixed(decimals)}${suffix}`),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return <span ref={ref}>{display}</span>;
}

function findStat(stats: Stat[], label: string, fallback: string) {
  return stats.find((s) => s.label.toLowerCase() === label.toLowerCase())?.value ?? fallback;
}

export function Stats({ stats }: { stats: Stat[] }) {
  const reduce = useReducedMotion();
  const max = Math.max(...ACTION_BARS.map((b) => b.value));

  const reach = findStat(stats, "Audience Reach", "800K+");
  const paid = findStat(stats, "Paid Campaign Reach", "262K+");
  const years = findStat(stats, "Years of Experience", "2+");
  const brands = findStat(stats, "FMCG Brands Managed", "3");

  return (
    <section
      className="border-y border-[var(--line)] bg-[var(--bg-2)] py-20 md:py-28"
      aria-label="Results"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Results</SectionLabel>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
              Creative backed by numbers.
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-[var(--muted)]">
            Six months of social, paid and website work across a growing FMCG
            portfolio.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Hero KPI */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 md:p-10 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.12] blur-3xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 text-[var(--accent)] opacity-15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              {[30, 52, 74, 96].map((r, i) => (
                <motion.circle
                  key={r}
                  cx="100"
                  cy="100"
                  r={r}
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, delay: 0.2 + i * 0.15, ease: EASE }}
                />
              ))}
            </svg>

            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Audience reach
            </p>
            <p className="mt-6 text-[clamp(4rem,9vw,7.5rem)] font-extrabold leading-none tracking-[-0.05em] text-[var(--fg)]">
              <AnimatedValue value={reach} />
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              People reached across the managed social portfolio in six months.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6">
              <div>
                <p className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--accent)]">
                  <AnimatedValue value={paid} />
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
                  Paid campaign reach
                </p>
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--fg)]">
                  <AnimatedValue value="$0.004" />
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
                  Avg. cost per result
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 md:p-10 lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              From reach to action
            </p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              What the attention turned into
            </h3>

            <ul className="mt-10 space-y-6">
              {ACTION_BARS.map((bar, i) => (
                <li key={bar.label}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-[var(--fg)]">{bar.label}</span>
                    <span className="text-lg font-extrabold tracking-[-0.02em] text-[var(--fg)]">
                      {bar.display}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-3 overflow-hidden rounded-full bg-[var(--line)]"
                    role="img"
                    aria-label={`${bar.label}: ${bar.display}`}
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/60"
                      initial={reduce ? false : { width: 0 }}
                      whileInView={{ width: `${(bar.value / max) * 100}%` }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 1.2, delay: 0.15 + i * 0.1, ease: EASE }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Credibility strip */}
          <div className="grid grid-cols-2 gap-5 lg:col-span-12">
            {[
              { value: years, label: "Years of experience" },
              { value: brands, label: "FMCG brands managed" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                className="flex items-baseline gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] px-6 py-6 md:px-10 md:py-8"
              >
                <span className="text-4xl font-extrabold tracking-[-0.04em] text-[var(--fg)] md:text-6xl">
                  <AnimatedValue value={item.value} />
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)] md:text-sm">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
