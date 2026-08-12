"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block will-change-[opacity]">
      {children}&nbsp;
    </motion.span>
  );
}

export function Philosophy({
  lines,
  statement,
}: {
  lines: string[];
  statement: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.35"],
  });

  if (reduce) {
    return (
      <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-44" aria-label="Creative philosophy">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          {lines.map((line, i) => (
            <p
              key={i}
              className={`text-[clamp(2rem,5.5vw,4.75rem)] font-extrabold leading-[1.05] tracking-[-0.04em] ${
                i === 0 ? "text-[var(--fg)]" : i === 1 ? "text-[var(--muted)]" : "text-[var(--accent)]"
              }`}
            >
              {line}
            </p>
          ))}
          <p className="mt-12 max-w-xl text-pretty leading-relaxed text-[var(--muted)]">
            {statement}
            
  
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-44" aria-label="Creative philosophy">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,57,53,0.1),transparent_65%)] blur-3xl"
      />
      <div ref={ref} className="mx-auto max-w-[1440px] px-6 md:px-10">
        {lines.map((line, li) => (
          <p
            key={li}
            className={`max-w-6xl text-[clamp(2rem,5.5vw,4.75rem)] font-extrabold leading-[1.05] tracking-[-0.04em] ${
              li === 0 ? "text-[var(--fg)]" : li === 1 ? "text-[var(--muted)]" : "text-[var(--accent)]"
            }`}
          >
            {line.split(" ").map((word, wi) => {
              const start = li * 0.14 + wi * 0.05;
              return (
                <Word
                  key={`${li}-${wi}`}
                  progress={scrollYProgress}
                  range={[start, start + 0.11]}
                >
                  {word}
                </Word>
              );
            })}
          </p>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-12 max-w-xl text-pretty leading-relaxed text-[var(--muted)]"
        >
          {statement}
          

        </motion.p>
      </div>
    </section>
  );
}