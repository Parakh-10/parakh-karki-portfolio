"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About({
  avatar,
  name,
  eyebrow,
  heading1,
  heading2,
  bio,
  pillars,
}: {
  avatar: string;
  name: string;
  eyebrow: string;
  heading1: string;
  heading2: string;
  bio: string[];
  pillars: string[];
}) {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative py-24 md:py-36" aria-label="About Parakh">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Portrait */}
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]">
              <Image
                src={avatar}
                alt={`Portrait of ${name}`}
                width={900}
                height={1125}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-auto w-full object-cover"
                priority={false}
              />
            </div>
            <span className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(229,57,53,0.25),transparent_65%)] blur-2xl" />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7 lg:py-6">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
            {heading1}{" "}
            <span className="text-[var(--accent)]">{heading2}</span>
          </h2>

          <div className="mt-8 space-y-5 text-pretty leading-relaxed text-[var(--muted)]">
            {bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {pillars.map((pillar, i) => (
              <motion.span
                key={pillar}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-full border border-[var(--line)] bg-[var(--card)] px-5 py-2.5 text-sm font-medium text-[var(--fg)]"
              >
                {pillar}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}