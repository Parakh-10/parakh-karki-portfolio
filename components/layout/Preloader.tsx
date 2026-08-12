"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [phase, setPhase] = useState<"pk" | "name" | "done">("pk");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("name"), 650);
    const t2 = setTimeout(() => setPhase("done"), 1400);
    const t3 = setTimeout(() => setVisible(false), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#050505]"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: EASE }}
          aria-label="Loading"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative h-24 overflow-hidden">
              <AnimatePresence mode="wait">
                {phase === "pk" && (
                  <motion.span
                    key="pk"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="block text-8xl font-extrabold tracking-tighter text-[#F5F5F5]"
                  >
                    PK
                  </motion.span>
                )}
                {phase === "name" && (
                  <motion.span
                    key="name"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="block text-4xl font-bold tracking-[0.08em] text-[#F5F5F5] md:text-5xl"
                  >
                    PARAKH KARKI
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <motion.span
              className="h-px w-16 bg-[#E53935]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}