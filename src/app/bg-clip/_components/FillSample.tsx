"use client";

import { useState } from "react";

/** The fill demo is a toggle button. Hover previews the fill on desktop;
    click, tap, Enter or Space keeps it filled (aria-pressed). */
export default function FillSample({ word }: { word: string }) {
  const [filled, setFilled] = useState(false);
  return (
    <button
      type="button"
      className="ct-sample ct-sample--fill ct-fill-button"
      aria-pressed={filled}
      onClick={() => setFilled((on) => !on)}
    >
      {word}
    </button>
  );
}
