import { Fragment } from "react";
import "./typewriter.css";

type Line = {
  text: string;
  muted?: boolean;
  /** Start this line on a new line (default). False keeps it on the same line. */
  newLine?: boolean;
};

/** Milliseconds between letters. */
const STEP = 45;

/**
 * Types the lede out one letter at a time when the page opens.
 *
 * The width trick from the laptop needs a monospace font and a single line.
 * The lede is neither, so each letter is its own span that appears on a
 * delay instead. Works in any font and wraps like normal text.
 */
export default function TypeLede({ lines }: { lines: Line[] }) {
  const total = lines.reduce((n, l) => n + l.text.length, 0);
  let index = 0;

  return (
    <>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <Fragment key={li}>
            {li > 0 ? (line.newLine === false ? " " : <br />) : null}
            <span className={line.muted ? "post-header-lede-muted" : undefined}>
              {line.text.split("").map((char) => {
                const i = index++;
                return (
                  <span
                    key={i}
                    className={i === total - 1 ? "tw-char tw-char--last" : "tw-char"}
                    style={{ "--delay": `${i * STEP}ms` } as React.CSSProperties}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
