import { EFFECT_STYLES } from "../_data/effects";
import "./clip-text.css";

const LETTERS = [
  { letter: "C", key: "gingham" },
  { letter: "L", key: "stripes" },
  { letter: "I", key: "gradient" },
  { letter: "P", key: "checkers" },
];

export default function ClipCover() {
  return (
    <>
      <style>{EFFECT_STYLES}</style>
      <div className="ct-cover" aria-hidden="true">
        {LETTERS.map(({ letter, key }) => (
          <span key={key} className={`ct-cover-letter ct-sample--${key}`}>
            {letter}
          </span>
        ))}
      </div>
    </>
  );
}
