"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./clip-title.css";

/** The page title, filled with the flower photo from "Photo-filled
    text". As the page scrolls, the photo moves back by the same amount,
    so it stays still on screen and the title slides over it, like the
    fixed photo demo. The look lives in clip-title.css. */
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

/** A few words of the lede, with a shimmer that keeps sweeping through. */
export function LedeShimmer({ children }: { children: ReactNode }) {
  return <span className="ct-lede-shimmer">{children}</span>;
}
