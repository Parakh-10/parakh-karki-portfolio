"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/types";

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() => {
    if (reduce) return value;
    const num = parseFloat(value);
    return isNaN(num) ? value : "0";
  });

  useEffect(() => {
    if (!inView || reduce) return;
    const num = parseFloat(value);
    if (isNaN(num)) return;
    const controls = animate(0, num, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        const decimals = value.includes(".") ? 1 : 0;
        setDisplay(v.toFixed(decimals));
      },
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {value.includes("+") ? "+" : ""}
    </span>
  );
}

export function Stats({ stats }: { stats: Stat[] }) {
  const reduce = useReducedMotion();

  return (
    <section className="border-y border-[var(--line)] bg-[var(--bg-2)]" aria-label="Highlights">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.8,
              delay: reduce ? 0 : i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group px-6 py-10 md:px-10 md:py-14"
          >
            <p className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-[-0.03em] text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--accent)]">
              {stat.numeric ? <CountUp value={stat.value} /> : stat.value}
            </p>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}