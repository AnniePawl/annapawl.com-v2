import type { PaletteColor } from "../../../components/ui/colorTokens";

export type Pattern = {
  key: string;
  title: string;
  tone: PaletteColor;
  /** Show it in the cover grid up top. */
  cover?: boolean;
  /** The CSS declarations, shown in the post and used to draw the swatch. */
  css: string;
};

export const PATTERNS: Pattern[] = [
  {
    key: "stripes",
    title: "Stripes",
    tone: "pink-bold",
    cover: true,
    css: `background: repeating-linear-gradient(
  45deg,
  var(--pink-bold) 0 12px,
  var(--marigold-soft) 0 24px
);`,
  },
  {
    key: "gingham",
    title: "Gingham",
    tone: "iris-bold",
    cover: true,
    css: `background:
  linear-gradient(90deg, color-mix(in srgb, var(--red-bold) 50%, transparent) 50%, transparent 0),
  linear-gradient(color-mix(in srgb, var(--red-bold) 50%, transparent) 50%, transparent 0),
  var(--cream);
background-size: 32px 32px;`,
  },
  {
    key: "checkerboard",
    title: "Checkerboard",
    tone: "pink-bold",
    cover: true,
    css: `background:
  linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0),
  linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0)
    20px 20px,
  var(--lime-soft);
background-size: 40px 40px;`,
  },
  {
    key: "plaid",
    title: "Plaid",
    tone: "iris-bold",
    cover: true,
    css: `background:
  repeating-linear-gradient(90deg, transparent 0 28px, var(--lemon-soft) 0 30px, transparent 0 60px),
  repeating-linear-gradient(transparent 0 28px, var(--lemon-soft) 0 30px, transparent 0 60px),
  repeating-linear-gradient(90deg, transparent 0 20px, color-mix(in srgb, var(--red-bold) 50%, transparent) 0 40px, transparent 0 60px),
  repeating-linear-gradient(transparent 0 20px, color-mix(in srgb, var(--red-bold) 50%, transparent) 0 40px, transparent 0 60px),
  var(--blue-bold);`,
  },
  {
    key: "zigzag",
    title: "Zigzag",
    tone: "pink-bold",
    css: `background:
  linear-gradient(135deg, var(--coral-bold) 25%, transparent 0) -20px 0,
  linear-gradient(225deg, var(--coral-bold) 25%, transparent 0) -20px 0,
  linear-gradient(315deg, var(--coral-bold) 25%, transparent 0),
  linear-gradient(45deg, var(--coral-bold) 25%, transparent 0),
  var(--sky-soft);
background-size: 40px 40px;`,
  },
  {
    key: "diamonds",
    title: "Diamonds",
    tone: "iris-bold",
    cover: true,
    css: `background:
  linear-gradient(135deg, var(--iris-bold) 25%, transparent 0),
  linear-gradient(225deg, var(--iris-bold) 25%, transparent 0),
  linear-gradient(315deg, var(--iris-bold) 25%, transparent 0),
  linear-gradient(45deg, var(--iris-bold) 25%, transparent 0),
  var(--mint-soft);
background-size: 40px 40px;`,
  },
];

/** One CSS rule per pattern, so the swatches use the exact CSS shown in the post. */
export const PATTERN_STYLES = PATTERNS.map(
  (p) => `.gp-swatch--${p.key} {\n${p.css}\n}`,
).join("\n");
