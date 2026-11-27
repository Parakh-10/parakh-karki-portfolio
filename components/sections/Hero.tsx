"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { useMemo, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { scrollTo } from "@/lib/scroll";
import type { HeroContent, Project } from "@/lib/types";

const EASE = [0.76, 0, 0.24, 1] as const;

interface FloatCard {
  src: string;
  alt: string;
  width: number;
  height: number;
  depth: number;
  className: string;
  float: [number, number];
}

const POSITIONS = [
  { depth: 0.22, className: "left-[4%] top-[6%] w-[44%]", float: [0, -10] as [number, number] },
  { depth: 0.4, className: "right-[10%] top-[0%] w-[34%]", float: [0, -14] as [number, number] },
  { depth: 0.16, className: "bottom-[2%] left-[16%] w-[38%]", float: [0, 10] as [number, number] },
  { depth: 0.34, className: "bottom-[12%] right-[2%] w-[30%]", float: [0, 8] as [number, number] },
];

function buildCards(projects: Project[]): FloatCard[] {
  // Round-robin across brands so the hero shows real creatives, not logos.
  const sources: { src: string; alt: string; width: number; height: number }[] = [];
  const maxDepth = Math.max(0, ...projects.map((p) => p.gallery.length));
  for (let d = 0; d < maxDepth && sources.length < 4; d++) {
    for (const p of projects) {
      if (sources.length >= 4) break;
      if (p.gallery[d]) sources.push(p.gallery[d]);
    }
  }
  return sources.slice(0, 4).map((s, i) => ({
    src: s.src,
    alt: s.alt,
    width: s.width,
    height: s.height,
    ...POSITIONS[i],
  }));
}

function ParallaxCard({
  card,
  sx,
  sy,
}: {
  card: FloatCard;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(sx, [-1, 1], [-card.depth * 70, card.depth * 70]);
  const y = useTransform(sy, [-1, 1], [-card.depth * 70, card.depth * 70]);

  return (
    <div className={`absolute ${card.className}`}>
      <motion.div
        style={{ x, y }}
        animate={reduce ? undefined : { y: card.float }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[var(--card)] shadow-2xl shadow-black/40"
      >
        <Image
          src={card.src}
          alt={card.alt}
          width={card.width}
          height={card.height}
          className="h-auto w-full object-cover"
          priority
        />
      </motion.div>
    </div>
  );
}

export function Hero({
  resumeUrl,
  hero,
  projects,
}: {
  resumeUrl: string;
  hero: HeroContent;
  projects: Project[];
}) {
  const reduce = useReducedMotion();
  const groupRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const cards = useMemo(() => buildCards(projects), [projects]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = groupRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col overflow-hidden"
      aria-label="Introduction"
    >
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(229,57,53,0.12),transparent_65%)] blur-2xl"
      />

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 pt-32 pb-16 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pt-28">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 2.05 }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-[var(--accent)]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--muted)] md:text-xs">
              {hero.eyebrowPrefix}
            </p>
          </motion.div>

          <h1 className="text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <TextReveal
              text={hero.headline1}
              delay={2.1}
              stagger={0.09}
              className="block text-[var(--fg)]"
            />
            <TextReveal
              text={hero.headline2}
              delay={2.35}
              stagger={0.09}
              className="block"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 2.7 }}
            className="mt-8 max-w-md text-pretty text-base leading-relaxed text-[var(--muted)] md:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 2.85 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="#work" onClick={() => scrollTo("#work")}>
              {hero.primaryCta}
            </Button>
            <Button href={resumeUrl} variant="outline" external download>
              <Download className="h-4 w-4" />
              {hero.secondaryCta}
            </Button>
          </motion.div>
        </div>

        {/* Visual collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 2.4 }}
          className="relative hidden h-[560px] lg:col-span-5 lg:block lg:h-[640px]"
          aria-hidden="true"
        >
          <div
            ref={groupRef}
            className="relative h-full w-full"
            onMouseMove={onMove}
          >
            {cards.map((card) => (
              <ParallaxCard key={card.src} card={card} sx={sx} sy={sy} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex flex-col items-center gap-3 text-[var(--muted)]">
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.3em]"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}