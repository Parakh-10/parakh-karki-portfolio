"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let active = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      active = !!target?.closest("a, button, [data-cursor], [role='button']");
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    function tick() {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) dot.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      if (ring) {
        ring.style.width = active ? "56px" : "36px";
        ring.style.height = active ? "56px" : "36px";
        ring.style.borderColor = active ? "var(--accent)" : "rgba(128,128,128,0.5)";
        ring.style.background = active ? "rgba(229,57,53,0.08)" : "transparent";
        ring.style.transform = `translate3d(${rx - 28}px, ${ry - 28}px, 0)`;
      }
      raf = 0;
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[var(--accent)]"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 box-border h-9 w-9 rounded-full border"
        style={{
          transition:
            "width .3s ease, height .3s ease, border-color .3s ease, opacity .3s ease, background-color .3s ease",
        }}
      />
      <style jsx global>{`
        .has-custom-cursor,
        .has-custom-cursor * {
          cursor: none !important;
        }
      `}</style>
    </div>
  );
}