"use client";

import { useId, useState } from "react";

const START = { first: 30, second: 70 };

/** Drag two color stops and watch the blend between them shrink, then snap into a hard stop. */
export default function StopSlider() {
  const [first, setFirst] = useState(START.first);
  const [second, setSecond] = useState(START.second);
  const firstId = useId();
  const secondId = useId();

  // When the second stop meets or passes the first, there's no room left to blend.
  const hard = second <= first;
  const gradient = `linear-gradient(to right, var(--blue-bold) ${first}%, var(--sky-soft) ${second}%)`;

  return (
    <div className="stop-slider">
      <div className="stop-slider-swatch" style={{ background: gradient }}>
        {/* Little markers showing where each stop sits */}
        <span className="stop-slider-marker" style={{ left: `${first}%` }} aria-hidden="true" />
        <span className="stop-slider-marker" style={{ left: `${second}%` }} aria-hidden="true" />
        {hard && (
          <span className="stop-slider-badge" aria-hidden="true">
            Hard stop!
          </span>
        )}
      </div>

      <code className="stop-slider-code">
        linear-gradient(to right, var(--blue-bold) <b>{first}%</b>, var(--sky-soft){" "}
        <b>{second}%</b>)
      </code>

      <div className="stop-slider-controls">
        <label htmlFor={firstId}>Blue stop</label>
        <input
          id={firstId}
          type="range"
          min={0}
          max={100}
          value={first}
          onChange={(e) => setFirst(Number(e.target.value))}
        />
        <output htmlFor={firstId}>{first}%</output>

        <label htmlFor={secondId}>Sky stop</label>
        <input
          id={secondId}
          type="range"
          min={0}
          max={100}
          value={second}
          onChange={(e) => setSecond(Number(e.target.value))}
        />
        <output htmlFor={secondId}>{second}%</output>
      </div>

      <button
        type="button"
        className="stop-slider-reset focus-ring"
        onClick={() => {
          setFirst(START.first);
          setSecond(START.second);
        }}
      >
        Reset
      </button>

      {/* Screen readers hear when the blend disappears */}
      <p className="sr-only" aria-live="polite">
        {hard ? "The stops meet. No blend, just a hard stop." : ""}
      </p>
    </div>
  );
}
