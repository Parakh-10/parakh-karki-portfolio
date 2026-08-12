"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
  external?: boolean;
  download?: boolean;
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  external,
  download,
}: ButtonProps) {
  const reduce = useReducedMotion();
  const base = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
    variant === "primary"
      ? "bg-[#F5F5F5] text-[#0a0a0a] hover:bg-[#E53935] hover:text-white dark:bg-[#F5F5F5] dark:text-[#0a0a0a]"
      : "border border-[var(--line)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
    className
  );

  const arrow = (
    <ArrowUpRight
      className={cn(
        "h-4 w-4 transition-transform duration-300",
        "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      )}
    />
  );

  const inner = (
    <>
      {reduce ? (
        <span className="inline-flex items-center gap-2">
          {children}
          {arrow}
        </span>
      ) : (
        <span className="inline-flex items-center gap-2">
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
            {children}
          </span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            {arrow}
          </span>
        </span>
      )}
    </>
  );

  return (
    <Magnetic strength={0.2}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={base} onClick={onClick} download={download}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={base} onClick={onClick}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}