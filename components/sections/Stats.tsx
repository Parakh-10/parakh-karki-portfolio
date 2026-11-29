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

/**
 * 3 Sisters case chart (Meta Insights, Facebook + Instagram views).
 * Fill THREE_SISTERS_PERIOD once the date range of the screenshot is confirmed,
 * e.g. "Jan 1 – Nov 28, 2026". It is shown under the chart when not empty.
 */
const THREE_SISTERS = { ads: 401167, organic: 41867, viewers: 232047 };
const THREE_SISTERS_PERIOD = "";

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


function ThreeSistersCard({ reduce }: { reduce: boolean }) {
  const { ads, organic, viewers } = THREE_SISTERS;
  const total = ads + organic;
  const adsShare = ads / total;
  const adsPct = Math.round(adsShare * 100);
  const rows = [
    { label: "From ads (paid)", value: "401K", pct: `${adsPct}%`, dot: "bg-[var(--accent)]" },
    { label: "From organic", value: "41.9K", pct: `${100 - adsPct}%`, dot: "bg-[var(--fg)] opacity-80" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 md:p-10 lg:col-span-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="relative mx-auto h-64 w-64 lg:col-span-4">
          <svg
            viewBox="0 0 200 200"
            role="img"
            aria-label={`3 Sisters views: ${adsPct}% from ads, ${100 - adsPct}% organic`}
            className="h-full w-full -rotate-90"
          >
            <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="22" className="text-[var(--fg)] opacity-80" />
            <motion.circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="22"
              initial={reduce ? { pathLength: adsShare } : { pathLength: 0 }}
              whileInView={{ pathLength: adsShare }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="text-4xl font-extrabold tracking-[-0.04em] text-[var(--fg)]">
                <AnimatedValue value="443K" />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Total views
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
            Case in point · 3 Sisters
          </p>
          <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
            Paid-led reach, with organic on the rise
          </h3>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-[var(--muted)]">
            On the brand where I ran Meta Ads, {adsPct}% of views came from paid
            campaigns, while organic views grew 92.5% against the previous period.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {rows.map((r) => (
              <li key={r.label} className="rounded-2xl border border-[var(--line)] p-5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--muted)]">
                  <span className={`h-2.5 w-2.5 rounded-full ${r.dot}`} />
                  {r.label}
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--fg)]">
                    <AnimatedValue value={r.value} />
                  </span>
                  <span className="text-sm font-semibold text-[var(--muted)]">{r.pct}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
            <span>
              <strong className="font-extrabold text-[var(--fg)]">
                {Math.round(viewers / 1000)}K
              </strong>{" "}
              unique viewers
            </span>
            <span>Source: Meta Insights, Facebook &amp; Instagram</span>
            {THREE_SISTERS_PERIOD && <span>{THREE_SISTERS_PERIOD}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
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
  const brands = findStat(stats, "Brands & Accounts Managed", "6+");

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
              Combined audience reach
            </p>
            <p className="mt-6 text-[clamp(4rem,9vw,7.5rem)] font-extrabold leading-none tracking-[-0.05em] text-[var(--fg)]">
              <AnimatedValue value={reach} />
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              Total reach across all managed brand pages combined, in six months.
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

          {/* 3 Sisters case chart */}
          <ThreeSistersCard reduce={!!reduce} />

          {/* Credibility strip */}
          <div className="grid grid-cols-2 gap-5 lg:col-span-12">
            {[
              { value: years, label: "Years of experience" },
              { value: brands, label: "Brands & accounts managed" },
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
