import CodeBlock from "../../../components/ui/CodeBlock";
import type { Basic } from "../_data/basics";

/** Two swatches side by side, labeled, with both declarations in one code block. */
export default function DemoPair({ left, right }: { left: Basic; right: Basic }) {
  const code = `/* ${left.label} */\n${left.css}\n\n/* ${right.label} */\n${right.css}`;
  return (
    <div className="lg1-demo">
      <div className="lg1-demo-pair">
        {[left, right].map((b) => (
          <div key={b.key}>
            <div className={`lg1-swatch lg1-swatch--${b.key}`} aria-hidden="true" />
            <span className="lg1-tile-label">{b.label}</span>
          </div>
        ))}
      </div>
      <CodeBlock code={code} tone="sky" />
    </div>
  );
}
