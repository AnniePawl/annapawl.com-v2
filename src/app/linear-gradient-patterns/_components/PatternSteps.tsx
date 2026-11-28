type Step = { key: string; label: string };

/** A pattern built up one step at a time. Each step's swatch is styled by its key. */
export default function PatternSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="gp-steps">
      {steps.map((step) => (
        <figure key={step.key} className="gp-step">
          <div className={`gp-step-swatch gp-step-swatch--${step.key}`} aria-hidden="true" />
          <figcaption className="gp-shelf-label">{step.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
