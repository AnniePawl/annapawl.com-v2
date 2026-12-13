"use client";

import { useEffect, useRef } from "react";

/** A word whose photo stays still on screen while the word scrolls past.
    background-attachment: fixed does this in CSS, but combined with
    background-clip: text it glitches in Firefox and is ignored on iPhones,
    so this moves the background by however far the word has scrolled. */
export default function FixedSample({ word }: { word: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Cover the whole screen (the photo is 3:2), like `cover` on a fixed background.
      const width = Math.max(vw, vh * 1.5);
      const height = width / 1.5;
      // Shift the photo back by the word's position, so it lines up with the screen.
      const x = (vw - width) / 2 - box.left;
      const y = (vh - height) / 2 - box.top;
      el.style.backgroundSize = `${width}px ${height}px`;
      el.style.backgroundPosition = `${x}px ${y}px`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p ref={ref} className="ct-sample ct-sample--fixed">
      {word}
    </p>
  );
}
