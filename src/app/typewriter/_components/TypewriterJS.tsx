"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import "./typewriter.css";

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1400;

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True when the reader has reduced motion turned on. */
function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

/**
 * The JavaScript version: types a message, holds, deletes it, then moves
 * on to the next one. Changing text and backspacing are where CSS alone
 * gets awkward, since CSS has to know every message's length ahead of time.
 */
export default function TypewriterJS({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState("");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let phrase = 0;
    let length = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = phrases[phrase];
      length += deleting ? -1 : 1;
      setText(full.slice(0, length));

      let wait = deleting ? DELETE_MS : TYPE_MS;
      if (!deleting && length === full.length) {
        deleting = true;
        wait = HOLD_MS;
      } else if (deleting && length === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        wait = TYPE_MS * 4;
      }
      timer = setTimeout(tick, wait);
    };

    timer = setTimeout(tick, TYPE_MS);
    return () => clearTimeout(timer);
  }, [phrases, reduced]);

  return (
    <div className="tw-stage">
      <p className="tw-js">
        <span className="sr-only">{phrases.join(". ")}</span>
        <span aria-hidden="true">
          <span className="tw-js-prompt">$ </span>
          {reduced ? phrases[0] : text}
          <span className="tw-js-caret" />
        </span>
      </p>
    </div>
  );
}
