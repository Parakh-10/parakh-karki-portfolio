"use client";

import { useRef, useSyncExternalStore, type ReactNode, type MouseEvent } from "react";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

function subscribe(callback: () => void) {
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSnapshot() {
  return !window.matchMedia("(pointer: coarse)").matches;
}

/** Magnetic hover — element leans toward the cursor. Disabled for coarse pointers. */
export function Magnetic({ children, strength = 0.25, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useSyncExternalStore(subscribe, getSnapshot, () => true);

  return (
    <div
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className ?? ""}`}
      onMouseMove={
        finePointer
          ? (e: MouseEvent<HTMLDivElement>) => {
              const el = ref.current;
              if (!el) return;
              const rect = el.getBoundingClientRect();
              const relX = e.clientX - (rect.left + rect.width / 2);
              const relY = e.clientY - (rect.top + rect.height / 2);
              el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
            }
          : undefined
      }
      onMouseLeave={() => {
        const el = ref.current;
        if (el) el.style.transform = "translate(0px, 0px)";
      }}
    >
      {children}
    </div>
  );
}