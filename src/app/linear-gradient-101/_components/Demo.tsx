import CodeBlock from "../../../components/ui/CodeBlock";
import type { Basic } from "../_data/basics";

/** A swatch with its CSS underneath. */
export default function Demo({ basic }: { basic: Basic }) {
  return (
    <div className="lg1-demo">
      <div className={`lg1-swatch lg1-swatch--${basic.key}`} aria-hidden="true" />
      <CodeBlock code={basic.css} tone="sky" />
    </div>
  );
}
