import { PATTERN_STYLES, type Pattern } from "../_data/patterns";
import Swatch from "./Swatch";
import "./linear-gradient.css";

export default function PatternCover({ patterns }: { patterns: Pattern[] }) {
  return (
    <>
      {/* The pattern CSS, written once for the cover and the sections. */}
      <style>{PATTERN_STYLES}</style>
      <div className="gp-cover">
        {patterns.map((p) => (
          <a key={p.key} href={`#${p.key}`} className="gp-tile focus-ring" aria-label={`${p.title}: see the CSS`}>
            <Swatch pattern={p} />
          </a>
        ))}
      </div>
    </>
  );
}
