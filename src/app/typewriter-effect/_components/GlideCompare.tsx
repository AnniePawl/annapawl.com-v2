import "./typewriter.css";

const TEXT = "Access granted";

const ROWS = [
  { key: "glide", label: "Without steps()" },
  { key: "steps", label: "With steps(14)" },
];

/** The same width animation twice, in sync: once gliding, once in steps. */
export default function GlideCompare() {
  return (
    <figure className="tw-glide">
      <div className="tw-stage tw-stage--short tw-glide-stage">
        <span className="sr-only">
          Two copies of “Access granted” typing side by side. Without steps the
          letters are uncovered smoothly, a sliver at a time. With steps they
          appear one whole letter at a time.
        </span>
        <div className="tw-glide-rows" aria-hidden="true">
          {ROWS.map((row) => (
            <div key={row.key} className="tw-glide-row">
              <span className="tw-glide-label">{row.label}</span>
              <span className="tw-mono-line">
                <span className={`tw-steps tw-glide-text--${row.key}`}>{TEXT}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption>Same animation, same timing. Only one looks typed.</figcaption>
    </figure>
  );
}
