"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import type { Project } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const EASE = [0.76, 0, 0.24, 1] as const;

function Block({
  label,
  heading,
  body,
  delay = 0,
}: {
  label: string;
  heading: string;
  body: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} y={36}>
      <div className="max-w-3xl">
        <SectionLabel className="!mb-0">{label}</SectionLabel>
        <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
          {heading}
        </h3>
        <p className="mt-4 text-pretty leading-relaxed text-[var(--muted)]">{body}</p>
      </div>
    </Reveal>
  );
}

export function CaseStudyView({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const reduce = useReducedMotion();

  return (
    <article>
      {/* Intro */}
      <section className="relative overflow-hidden pt-36 pb-16 md:pt-48 md:pb-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full"
          style={{ background: `radial-gradient(circle, ${project.accent}22, transparent 65%)`, filter: "blur(40px)" }}
        />
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-wrap items-center gap-4 text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]"
          >
            <Link href="/#work" className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-[var(--accent)]">
              <ArrowLeft className="h-3.5 w-3.5" /> Work
            </Link>
            <span className="h-px w-8 bg-[var(--line)]" />
            <span>Case Study</span>
            <span className="h-px w-8 bg-[var(--line)]" />
            <span>{project.year}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="mt-8 text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-[var(--fg)]"
          >
            {project.brand}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-[var(--muted)]">
              {project.tagline}
            </p>
            <div className="flex flex-col gap-1 text-sm text-[var(--muted)]">
              <span>
                <span className="font-medium text-[var(--fg)]">Category —</span> {project.category}
              </span>
              <span>
                <span className="font-medium text-[var(--fg)]">Role —</span> {project.role}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero image */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal y={60}>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)]">
            <Image
              src={project.hero.src}
              alt={project.hero.alt}
              width={project.hero.width}
              height={project.hero.height}
              priority
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Overview / Challenge / Direction / Execution */}
      <section className="mx-auto flex max-w-[1440px] flex-col gap-16 px-6 py-24 md:px-10 md:py-32">
        <Block
          label="Overview"
          heading="Setting the scene."
          body={project.overview}
        />
        <Block
          label="The Challenge"
          heading="The problem to solve."
          body={project.challenge}
          delay={0.05}
        />
        <Block
          label="Creative Direction"
          heading="The creative bet."
          body={project.direction}
          delay={0.05}
        />
        <Block
          label="Execution"
          heading="Bringing it to life."
          body={project.execution}
          delay={0.05}
        />
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10 md:pb-32" aria-label="Selected work">
        <Reveal>
          <div className="mb-12 flex items-center gap-4">
            <SectionLabel className="!mb-0">Selected Work</SectionLabel>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {project.gallery.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.08} y={40} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
              <div className={`overflow-hidden rounded-2xl border border-[var(--line)] ${i === 0 ? "h-full" : ""}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outcomes / results */}
      <section className="border-y border-[var(--line)] bg-[var(--bg-2)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel className="!mb-0">Creative Outcomes</SectionLabel>
            <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.03em] text-[var(--fg)] md:text-4xl">
              What the work delivered.
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <ul className="flex flex-col gap-6">
              {project.outcomes.map((outcome, i) => (
                <motion.li
                  key={outcome}
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
                  className="flex items-start gap-4 border-b border-[var(--line)] pb-6"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <p className="text-pretty leading-relaxed text-[var(--fg)]/90">{outcome}</p>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.results.map((result) => (
                <div key={result.label} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                    {result.label}
                  </p>
                  <p className="mt-3 text-2xl font-extrabold tracking-[-0.02em]" style={{ color: project.accent }}>
                    {result.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-[var(--muted)]">{result.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <SectionLabel className="!mb-0">Deliverables</SectionLabel>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-3">
          {project.deliverables.map((d, i) => (
            <Reveal key={d} delay={i * 0.06}>
              <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--card)] px-5 py-2.5 text-sm font-medium text-[var(--fg)]">
                {d}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-[var(--line)]">
        <Link
          href={`/work/${next.slug}`}
          className="group block"
          aria-label={`Next project — ${next.brand}`}
        >
          <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-6 py-24 text-center md:py-32 md:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
              Next Project
            </p>
            <h2 className="flex items-center gap-6 text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold tracking-[-0.04em] text-[var(--fg)] transition-colors duration-500 group-hover:text-[var(--accent)]">
              {next.brand}
              <ArrowUpRight className="h-[0.6em] w-[0.6em] transition-transform duration-500 group-hover:rotate-45" />
            </h2>
          </div>
        </Link>
      </section>
    </article>
  );
}