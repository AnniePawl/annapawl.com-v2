import type { PaletteColor } from "../../../components/ui/colorTokens";

export type Basic = {
  key: string;
  /** Short label under the cover tile. */
  label: string;
  /** Show it in the cover row up top. */
  cover?: boolean;
  /** The CSS declarations, shown in the post and used to draw the swatch. */
  css: string;
  tone: PaletteColor;
};

export const BASICS: Basic[] = [
  {
    key: "blend",
    label: "Two colors",
    cover: true,
    tone: "pink-bold",
    css: `background: linear-gradient(var(--pink-bold), var(--marigold-soft));`,
  },
  {
    key: "direction",
    label: "to right",
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--sky-soft), var(--iris-bold));`,
  },
  {
    key: "angle",
    label: "45deg",
    cover: true,
    tone: "iris-bold",
    css: `background: linear-gradient(45deg, var(--mint-soft), var(--teal-bold));`,
  },
  {
    key: "stops",
    label: "Color stops",
    cover: true,
    tone: "pink-bold",
    css: `background: linear-gradient(
  to right,
  var(--coral-bold) 20%,
  var(--marigold-soft) 50%,
  var(--pink-bold) 80%
);`,
  },
  {
    key: "hard-stop",
    label: "Hard stop",
    cover: true,
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--red-bold) 50%, var(--sky-soft) 50%);`,
  },
  {
    key: "repeating",
    label: "Repeating",
    cover: true,
    tone: "pink-bold",
    css: `background: repeating-linear-gradient(
  45deg,
  var(--pink-bold) 0 12px,
  var(--marigold-soft) 0 24px
);`,
  },
  {
    key: "size",
    label: "background-size",
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--iris-bold) 50%, var(--mint-soft) 0);
background-size: 40px 100%;`,
  },
];

export const basic = (key: string) => BASICS.find((b) => b.key === key)!;

/** One CSS rule per demo, so the swatches use the exact CSS shown in the post. */
export const BASIC_STYLES = BASICS.map((b) => `.lg1-swatch--${b.key} {\n${b.css}\n}`).join("\n");
