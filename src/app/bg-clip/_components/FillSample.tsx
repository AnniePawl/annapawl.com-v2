"use client";

import { useState } from "react";

/** The fill demo is a toggle button: click, tap, Enter or Space fills it,
    and aria-pressed is the only thing that decides whether it's filled. */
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
