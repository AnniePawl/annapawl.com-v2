"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./clip-title.css";

/** Page title - fixed image bg. Cool page scroll effect. */
export default function ClipTitle() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const shift = reduce.matches ? 0 : window.scrollY;
      el.style.setProperty("--ct-title-shift", `${shift}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    reduce.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      reduce.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} className="ct-title-photo">
      Background <span className="post-header-title-last">Clip</span>
    </span>
  );
}

/** Shimmer on post lede */
export function LedeShimmer({ children }: { children: ReactNode }) {
  return <span className="ct-lede-shimmer">{children}</span>;
}
