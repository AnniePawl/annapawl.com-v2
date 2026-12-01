import CodeBlock from "../../../components/ui/CodeBlock";
import "./typewriter.css";

const CSS = `.typing {
  display: inline-block;
  width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-family: menlo, monaco, monospace;
  border-right: 2px solid;
  animation:
    type 4s steps(14) infinite,
    blink 1s step-end infinite;
}

@keyframes type {
  60%, 100% { width: 14ch; } /* type, then hold */
}

@keyframes blink {
  50% { border-color: transparent; }
}`;

/** The basic steps() typewriter: one line of monospace text, typed on a loop. */
export default function StepsSample() {
  return (
    <>
      <div className="tw-stage tw-stage--short">
        <p className="tw-mono-line">
          <span className="sr-only">Access granted</span>
          <span className="tw-steps" aria-hidden="true">
            Access granted
          </span>
        </p>
      </div>
      <CodeBlock code={CSS} />
    </>
  );
}
