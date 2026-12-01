import "./typewriter.css";

const WORD = "Wild";

const ROWS = [
  { key: "mono", label: "Monospace" },
  { key: "regular", label: "Regular font" },
];

/**
 * The same frozen step in two fonts. Dashed lines mark every 1ch, which is
 * where steps() would stop. The faint word is what's still hidden; the dark
 * part is what one step has revealed so far.
 */
export default function MonoCompare() {
  return (
    <figure className="tw-cut">
      <div className="tw-cut-rows" aria-hidden="true">
        {ROWS.map((row) => (
          <div key={row.key} className={`tw-cut-row tw-cut-row--${row.key}`}>
            <span className="tw-cut-label">{row.label}</span>
            <span className="tw-cut-track">
              <span className="tw-cut-ghost">{WORD}</span>
              <span className="tw-cut-shown">{WORD}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption>
        The same first step in both fonts. Monospace shows the whole W. The
        regular font cuts it off partway.
      </figcaption>
    </figure>
  );
}
