import { BASIC_STYLES, type Basic } from "../_data/basics";
import "./linear-gradient-101.css";

export default function BasicsCover({ basics }: { basics: Basic[] }) {
  return (
    <>
      {/* The demo CSS, written once for the cover and the sections. */}
      <style>{BASIC_STYLES}</style>
      <ul className="lg1-cover">
        {basics.map((b) => (
          <li key={b.key} className="lg1-tile">
            <div className={`lg1-swatch lg1-swatch--${b.key}`} aria-hidden="true" />
            <span className="lg1-tile-label">{b.label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
