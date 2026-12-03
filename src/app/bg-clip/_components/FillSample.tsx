"use client";

import { useState } from "react";

/** The fill demo as a button, so it fills on hover, keyboard focus or tap.
    Tapping toggles it, since touch screens have no reliable hover. */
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
