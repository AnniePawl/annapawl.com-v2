"use client";

import Anatomy, { type AnatomyPart } from "../../../components/ui/Anatomy";

const PARTS: AnatomyPart[] = [
  {
    n: 1,
    name: "Property",
    desc: "A gradient is an image, so it goes on background (or background-image), never background-color.",
    el: ".ga-prop",
  },
  { n: 2, name: "Function", desc: "Blends colors along a straight line.", el: ".ga-fn" },
  {
    n: 3,
    name: "Direction",
    desc: "Which way the line runs. Leave it out and it runs top to bottom.",
    el: ".ga-dir",
    optional: true,
  },
  {
    n: 4,
    name: "Color stops",
    desc: "Two or more colors, each with an optional position along the line.",
    el: ".ga-stops",
  },
  { n: 5, name: "Result", desc: "The blend the browser paints.", el: ".ga-swatch" },
];

export default function GradientAnatomy() {
  return (
    <Anatomy
      className="gradient-anatomy"
      parts={PARTS}
      defaultPart={2}
      caption="The CSS for a gradient from blue to sky, running left to right, with the gradient it draws underneath. Its parts are described in the list below."
      figure={() => (
        <div className="ga-demo">
          <code className="ga-code">
            <span className="ga-prop">background</span>:{" "}
            <span className="ga-fn">linear-gradient</span>(
            <span className="ga-dir">to right</span>,{" "}
            <span className="ga-stops">var(--blue-bold) 20%, var(--sky-soft)</span>);
          </code>
          <div className="ga-swatch" />
        </div>
      )}
    />
  );
}
