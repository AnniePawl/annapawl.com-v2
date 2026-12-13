"use client";

import { useEffect, useState } from "react";
import Button from "../../../components/ui/Button";

/** One switch that pauses every looping animation on the page, title
    included. Reduced motion still stops them on its own. */
export default function PauseMotion() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (paused) root.dataset.ctPaused = "";
    else delete root.dataset.ctPaused;
    return () => {
      delete root.dataset.ctPaused;
    };
  }, [paused]);

  return (
    <Button
      size="sm"
      variant="secondary"
      tone="marigold"
      aria-pressed={paused}
      onClick={() => setPaused((p) => !p)}
    >
      {paused ? "Play animations" : "Pause animations"}
    </Button>
  );
}
