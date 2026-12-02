"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef, type ElementType } from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Word-by-word masked reveal.
 *
 * The in-view check runs on the wrapper (which is never clipped). Observing the
 * translated words themselves does not work: they sit below their own
 * overflow-hidden mask, so they never count as visible and never animate.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  as = "span",
}: TextRevealProps) {
  const Tag = as as ElementType;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const words = useMemo(() => text.split(" "), [text]);

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: inView ? 0 : "115%" }}
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
