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
    key: "checkerboard",
    title: "Checkerboard",
    tone: "teal-bold",
    cover: true,
    css: `background:
  linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0),
  linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0)
    20px 20px,
  var(--lime-soft);
background-size: 40px 40px;`,
  },
  {
    key: "zigzag",
    title: "Zigzag",
    tone: "sky-soft",
    cover: true,
    css: `background:
  linear-gradient(135deg, var(--cherry-bold) 25%, transparent 0) -30px 0,
  linear-gradient(225deg, var(--coral-bold) 25%, transparent 0) -30px 0,
  linear-gradient(315deg, var(--cherry-bold) 25%, transparent 0),
  linear-gradient(45deg, var(--coral-bold) 25%, transparent 0),
  var(--sky-soft);
background-size: 60px 60px;`,
  },
  {
    key: "graph-paper",
    title: "Graph paper",
    tone: "lemon-bold",
    cover: true,
    css: `background:
  linear-gradient(var(--periwinkle-bold) 3px, transparent 0),
  linear-gradient(90deg, var(--periwinkle-bold) 3px, transparent 0),
  linear-gradient(color-mix(in srgb, var(--periwinkle-bold) 55%, transparent) 1.5px, transparent 0),
  linear-gradient(90deg, color-mix(in srgb, var(--periwinkle-bold) 55%, transparent) 1.5px, transparent 0),
  var(--lemon-soft);
background-size: 80px 80px, 80px 80px, 16px 16px, 16px 16px;`,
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
background-size: 50px 50px;`,

  },
    {
    key: "gingham",
    title: "Gingham",
    tone: "pink-bold",
    cover: true,
    css: `background:
  linear-gradient(90deg, color-mix(in srgb, var(--pink-bold) 50%, transparent) 50%, transparent 0),
  linear-gradient(color-mix(in srgb, var(--pink-bold) 50%, transparent) 50%, transparent 0),
  var(--cream);
background-size: 33px 33px;`,
  },
  {
    key: "argyle",
    title: "Argyle",
    tone: "marigold-bold",
    cover: true,
    css: `background:
  linear-gradient(45deg, transparent calc(50% - 1px), var(--blue-bold) 0 calc(50% + 1px), transparent 0),
  linear-gradient(-45deg, transparent calc(50% - 1px), var(--blue-bold) 0 calc(50% + 1px), transparent 0),
  linear-gradient(135deg, var(--red-soft) 25%, transparent 0),
  linear-gradient(225deg, var(--red-soft) 25%, transparent 0),
  linear-gradient(315deg, var(--red-soft) 25%, transparent 0),
  linear-gradient(45deg, var(--red-soft) 25%, transparent 0),
  var(--marigold-soft);
background-size: 70px 70px;`,
  },


  {
    key: "bricks",
    title: "Bricks",
    tone: "green-bold",
    cover: true,
    css: `background:
  linear-gradient(335deg, var(--green-bold) 34.5px, transparent 0) 0 3px,
  linear-gradient(155deg, var(--green-bold) 34.5px, transparent 0) 6px 52.5px,
  linear-gradient(335deg, var(--green-bold) 34.5px, transparent 0) 43.5px 46.5px,
  linear-gradient(155deg, var(--green-bold) 34.5px, transparent 0) 51px 9px,
  var(--ivory);
background-size: 87px 87px;`,
  },
  {
    key: "pyramids",
    title: "Pyramids",
    tone: "orange-bold",
    cover: true,
    css: `--shade: color-mix(in srgb, var(--orange-bold), black 15%);
--deep: color-mix(in srgb, var(--orange-bold), black 30%);
background:
  linear-gradient(315deg, transparent 75%, var(--orange-soft) 0) -15px 0,
  linear-gradient(45deg, transparent 75%, var(--orange-soft) 0) -15px 0,
  linear-gradient(135deg, var(--orange-bold) 50%, transparent 0),
  linear-gradient(45deg, var(--shade) 50%, var(--deep) 0);
background-size: 30px 30px;`,
  },
    {
    key: "plaid",
    title: "Plaid",
    tone: "blue-bold",
    cover: true,
    css: `background:
  repeating-linear-gradient(90deg, transparent 0 28px, var(--lemon-soft) 0 30px, transparent 0 60px),
  repeating-linear-gradient(transparent 0 28px, var(--lemon-soft) 0 30px, transparent 0 60px),
  repeating-linear-gradient(90deg, transparent 0 20px, color-mix(in srgb, var(--blue-bold) 50%, transparent) 0 40px, transparent 0 60px),
  repeating-linear-gradient(transparent 0 20px, color-mix(in srgb, var(--blue-bold) 50%, transparent) 0 40px, transparent 0 60px),
  var(--pink-soft);`,
  },
  {
    key: "cubes",
    title: "3D cubes",
    tone: "teal-bold",
    cover: true,
    css: `--top: color-mix(in srgb, var(--teal-bold), black 20%);
background:
  linear-gradient(30deg, var(--top) 12%, transparent 12.5% 87%, var(--top) 87.5%),
  linear-gradient(150deg, var(--top) 12%, transparent 12.5% 87%, var(--top) 87.5%),
  linear-gradient(30deg, var(--top) 12%, transparent 12.5% 87%, var(--top) 87.5%) 20px 35px,
  linear-gradient(150deg, var(--top) 12%, transparent 12.5% 87%, var(--top) 87.5%) 20px 35px,
  linear-gradient(60deg, var(--teal-soft) 25%, transparent 25.5% 75%, var(--teal-soft) 75%),
  linear-gradient(60deg, var(--teal-soft) 25%, transparent 25.5% 75%, var(--teal-soft) 75%) 20px 35px,
  var(--teal-bold);
background-size: 40px 70px;`,
  },
];

/** Order of the sections in the post, least to most challenging. The cover grid uses PATTERNS order. */
export const SECTION_ORDER = [
  "gingham",
  "plaid",
  "graph-paper",
  "checkerboard",
  "diamonds",
  "argyle",
  "zigzag",
  "bricks",
  "pyramids",
  "cubes",
];

export const PATTERN_SECTIONS = SECTION_ORDER.map(
  (key) => PATTERNS.find((p) => p.key === key)!,
);

/** One CSS rule per pattern, so the swatches use the exact CSS shown in the post. */
export const PATTERN_STYLES = PATTERNS.map(
  (p) => `.gp-swatch--${p.key} {\n${p.css}\n}`,
).join("\n");
