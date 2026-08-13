"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { scrollTo } from "@/lib/scroll";

const EASE = [0.76, 0, 0.24, 1] as const;

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        mounted
          ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
          : "Toggle theme"
      }
      className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--fg)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 60, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid place-items-center"
        >
          {mounted
            ? theme === "dark"
              ? <Sun className="h-4 w-4" />
              : <Moon className="h-4 w-4" />
            : null}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar({
  resumeUrl,
  roleShort,
  location,
}: {
  resumeUrl: string;
  roleShort: string;
  location: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = useCallback((href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      setTimeout(() => scrollTo(href), 80);
    }
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.9 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled
            ? "border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-all duration-500 md:px-10",
            scrolled ? "h-16" : "h-20"
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {site.nav.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className="group relative text-sm font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--fg)]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)]"
            >
              <div className="flex w-4 flex-col gap-1.5">
                <span className="h-px w-full bg-[var(--fg)]" />
                <span className="h-px w-2/3 bg-[var(--fg)]" />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-[#050505] text-[#F5F5F5] md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex h-20 items-center justify-between px-6">
              <span className="text-sm font-extrabold tracking-tight">PK</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-2 px-8" aria-label="Mobile">
              {site.nav.map((item, i) => (
                <motion.button
                  key={item.href}
                  type="button"
                  onClick={() => go(item.href)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: EASE }}
                  className="group flex items-baseline gap-4 py-2 text-left"
                >
                  <span className="text-xs text-[#E53935]">0{i + 1}</span>
                  <span className="text-4xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#E53935]">
                    {item.label}
                  </span>
                </motion.button>
              ))}
              <motion.a
                href={resumeUrl}
                download
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#F5F5F5] px-6 py-3 text-sm font-medium text-[#0a0a0a]"
              >
                <Download className="h-4 w-4" /> Download Resume
              </motion.a>
            </nav>

            <div className="px-8 pb-10 text-xs uppercase tracking-[0.3em] text-white/40">
              {location} — {roleShort}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}