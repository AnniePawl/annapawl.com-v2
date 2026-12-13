import CodeBlock from "../../../components/ui/CodeBlock";
import type { Effect } from "../_data/effects";
import FillSample from "./FillSample";

export default function TextSample({ effect }: { effect: Effect }) {
  return (
    <>
      <div className="ct-stage">
        {effect.key === "fill" ? (
          <FillSample word={effect.word} />
        ) : (
          <p className={`ct-sample ct-sample--${effect.key}`}>{effect.word}</p>
        )}
      </div>
      <CodeBlock code={effect.css} highlight={effect.highlight} />
    </>
  );
}
