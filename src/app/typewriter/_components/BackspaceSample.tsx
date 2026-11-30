import CodeBlock from "../../../components/ui/CodeBlock";
import "./typewriter.css";

const CSS = `.backspace {
  width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-family: menlo, monaco, monospace;
  border-right: 2px solid;
  animation:
    type-and-erase 5s steps(14) infinite,
    blink 1s step-end infinite;
}

@keyframes type-and-erase {
  0%       { width: 0; }      /* start empty */
  40%      { width: 14ch; }   /* type */
  70%      { width: 14ch; }   /* hold */
  85%      { width: 0; }      /* backspace, faster */
  100%     { width: 0; }      /* rest */
}

@keyframes blink {
  50% { border-color: transparent; }
}`;

/** Types one message, holds it, then backspaces it, in pure CSS. */
export default function BackspaceSample() {
  return (
    <>
      <div className="tw-stage tw-stage--short">
        <p className="tw-backspace-line">
          <span className="sr-only">You look great</span>
          <span className="tw-backspace" aria-hidden="true">
            You look great
          </span>
        </p>
      </div>
      <CodeBlock code={CSS} />
    </>
  );
}
