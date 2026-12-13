"use client";

import { useState, type CSSProperties } from "react";
import CodeBlock from "../../../components/ui/CodeBlock";
import FilterTabs, { type FilterTabItem } from "../../../components/ui/FilterTabs";

type Clip = "border-box" | "padding-box" | "content-box" | "text";

const ITEMS: FilterTabItem<Clip>[] = [
  { value: "border-box", label: "border-box", marker: "var(--coral-bold)" },
  { value: "padding-box", label: "padding-box", marker: "var(--marigold-bold)" },
  { value: "content-box", label: "content-box", marker: "var(--emerald-bold)" },
  { value: "text", label: "text", marker: "var(--coral-bold)" },
];


/** One box, four clips. Switching the value shows how far the
    background reaches: under the border, inside it, behind the
    content, or only inside the letters. */
export default function ClipBoxDemo() {
  const [clip, setClip] = useState<Clip>("border-box");
  const isText = clip === "text";

  const css = `.box {
  border: 12px dashed var(--charcoal);
  padding: 24px;
  background: repeating-linear-gradient(
    45deg,
    var(--marigold-bold) 0 6px,
    var(--coral-bold) 0 12px
  );
${
  isText
    ? `  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;`
    : `  background-clip: ${clip};`
}
}`;

  const style: CSSProperties = { backgroundClip: clip, WebkitBackgroundClip: clip };

  return (
    <>
      <FilterTabs className="ct-box-tabs" items={ITEMS} value={clip} onChange={setClip} label="background-clip value" />
      <div className="ct-stage ct-stage--box">
        <div className="ct-box" data-clip={clip} style={style}>
          <div className="ct-box-content">content</div>
        </div>
      </div>
      <CodeBlock code={css} highlight={[isText ? "background-clip: text" : `background-clip: ${clip}`]} />
    </>
  );
}
