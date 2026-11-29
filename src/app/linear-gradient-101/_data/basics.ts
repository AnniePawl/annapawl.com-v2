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
    tone: "periwinkle-bold",
    css: `background: linear-gradient(var(--sky-soft), var(--blue-bold));`,
  },
  {
    key: "direction",
    label: "to right",
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--sky-soft), var(--slate-bold));`,
  },
  {
    key: "angle",
    label: "45deg",
    cover: true,
    tone: "iris-bold",
    css: `background: linear-gradient(45deg, var(--sky-soft), var(--slate-bold));`,
  },
  {
    key: "corner",
    label: "to top right",
    tone: "iris-bold",
    css: `background: linear-gradient(to top right, var(--sky-soft), var(--slate-bold));`,
  },
  {
    key: "stops",
    label: "Color stops",
    cover: true,
    tone: "pink-bold",
    css: `background: linear-gradient(
  to right,
  var(--blue-bold) 20%,
  var(--sky-soft) 50%,
  var(--slate-bold) 80%
);`,
  },
  {
    key: "hard-stop",
    label: "Hard stop",
    cover: true,
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--blue-bold) 50%, var(--sky-bold) 50%);`,
  },
  {
    key: "repeating",
    label: "Repeating",
    cover: true,
    tone: "pink-bold",
    css: `background: repeating-linear-gradient(
  45deg,
  var(--sky-soft) 0 12px,
  var(--blue-bold) 0 24px
);`,
  },
  {
    key: "size",
    label: "background-size",
    tone: "iris-bold",
    css: `background: linear-gradient(to right, var(--slate-bold) 50%, var(--sky-soft) 0);
background-size: 40px 100%;`,
  },
];

export const basic = (key: string) => BASICS.find((b) => b.key === key)!;

/** One CSS rule per demo, so the swatches use the exact CSS shown in the post. */
export const BASIC_STYLES = BASICS.map((b) => `.lg1-swatch--${b.key} {\n${b.css}\n}`).join("\n");
