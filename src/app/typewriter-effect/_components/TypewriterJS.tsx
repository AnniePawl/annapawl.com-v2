"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import "./typewriter.css";

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1400;
/** How long a finished message holds before starting over (type mode). */
const RESTART_MS = 1600;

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
 * The JavaScript typewriter.
 *
 * Default: types the first message, holds it, then starts over, the same
 * thing the steps() demo does.
 * With `backspace`: types a message, holds, deletes it letter by letter,
 * then moves on to the next message.
 */
export default function TypewriterJS({
  phrases,
  backspace = false,
}: {
  phrases: string[];
  backspace?: boolean;
}) {
  const [text, setText] = useState("");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let phrase = 0;
    let length = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const typeOnly = () => {
      const full = phrases[0];
      length += 1;
      setText(full.slice(0, length));
      if (length < full.length) {
        timer = setTimeout(typeOnly, TYPE_MS);
      } else {
        length = 0;
        timer = setTimeout(typeOnly, RESTART_MS);
      }
    };

    const typeAndDelete = () => {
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
      timer = setTimeout(typeAndDelete, wait);
    };

    const tick = backspace ? typeAndDelete : typeOnly;
    timer = setTimeout(tick, TYPE_MS);
    return () => clearTimeout(timer);
  }, [phrases, reduced, backspace]);

  const shown = backspace ? phrases : phrases.slice(0, 1);

  return (
    <div className="tw-stage tw-stage--short">
      <p className="tw-js">
        <span className="sr-only">{shown.join(". ")}</span>
        <span aria-hidden="true">
          {reduced ? phrases[0] : text}
          <span className="tw-js-caret" />
        </span>
      </p>
    </div>
  );
}
