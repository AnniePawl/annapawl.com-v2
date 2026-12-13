export type Effect = {
  key: string;
  word: string;
  /** Full CSS for the effect, written against `.clip-text` so it reads like real code. */
  css: string;
  /** Pieces of the CSS to highlight in its code block. */
  highlight?: string[];
};

export const EFFECTS: Effect[] = [
  {
    key: "gradient",
    word: "Gradient",
    css: `.clip-text {
  background: linear-gradient(
    90deg,
    var(--coral-bold),
    var(--marigold-bold),
    var(--emerald-bold)
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
  },
  {
    key: "stripes",
    word: "Stripes",
    css: `.clip-text {
  background: repeating-linear-gradient(
    45deg,
    var(--coral-bold) 0 6px,
    var(--marigold-bold) 0 12px,
    var(--emerald-bold) 0 18px
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
  },
  {
    key: "gingham",
    word: "Gingham",
    css: `.clip-text {
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--emerald-bold) 55%, transparent) 50%, transparent 0),
    linear-gradient(color-mix(in srgb, var(--emerald-bold) 55%, transparent) 50%, transparent 0),
    var(--marigold-bold);
  background-size: 12px 12px;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
  },
  {
    key: "checkers",
    word: "Checkers",
    css: `.clip-text {
  background:
    linear-gradient(45deg, var(--emerald-bold) 25%, transparent 0 75%, var(--emerald-bold) 0),
    linear-gradient(45deg, var(--emerald-bold) 25%, transparent 0 75%, var(--emerald-bold) 0)
      8px 8px,
    var(--marigold-bold);
  background-size: 16px 16px;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
  },
  {
    key: "shimmer",
    word: "Shimmer",
    css: `.clip-text {
  background: linear-gradient(
    110deg,
    var(--emerald-bold) 40%,
    var(--marigold-bold) 50%,
    var(--emerald-bold) 60%
  );
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 3s linear infinite;
}

@keyframes shimmer {
  from { background-position: 100% 0; }
  to { background-position: 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .clip-text { animation: none; }
}`,
  },
  {
    key: "flow",
    word: "Flowing",
    css: `.clip-text {
  /* Starts and ends on the same emerald, so the loop has no seam. */
  background: linear-gradient(
    90deg,
    var(--emerald-bold),
    var(--marigold-bold),
    var(--coral-bold),
    var(--emerald-bold)
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: text-flow 6s linear infinite;
}

/* With a 200% wide background, -200% moves it exactly one copy over. */
@keyframes text-flow {
  from { background-position: 0 0; }
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .clip-text { animation: none; }
}`,
  },
  {
    key: "march",
    word: "Candy stripes",
    highlight: ["background-size: 32px 32px", "background-position: 32px 0"],
    css: `.clip-text {
  /* One 32px tile of diagonal stripes, repeated. */
  background: linear-gradient(
    45deg,
    var(--emerald-bold) 25%,
    var(--marigold-bold) 0 50%,
    var(--emerald-bold) 0 75%,
    var(--marigold-bold) 0
  );
  background-size: 32px 32px;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: text-march 1.6s linear infinite;
}

/* Slide by exactly one tile (the same 32px as background-size),
   so each tile lands where its neighbor was. */
@keyframes text-march {
  to { background-position: 32px 0; }
}

@media (prefers-reduced-motion: reduce) {
  .clip-text { animation: none; }
}`,
  },
  {
    key: "spin",
    word: "Spin",
    css: `/* Registering --angle as an <angle> lets the browser animate it.
   Without this, a custom property just jumps from value to value. */
@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

.clip-text {
  background: conic-gradient(
    from var(--angle),
    var(--emerald-bold),
    var(--marigold-bold),
    var(--coral-bold),
    var(--emerald-bold)
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: text-spin 4s linear infinite;
}

@keyframes text-spin {
  to { --angle: 360deg; }
}

@media (prefers-reduced-motion: reduce) {
  .clip-text { animation: none; }
}`,
  },
  {
    key: "fill",
    word: "Fill",
    css: `.clip-text {
  /* A solid coral layer that starts with no height and grows up
     from the bottom. Until then, the outline shows the letters. */
  background: linear-gradient(var(--coral-bold), var(--coral-bold)) bottom / 100% 0% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--coral-bold);
  transition: background-size 0.6s ease;
}

/* Pressed keeps it filled. Focus gets its own outline instead. */
.clip-text[aria-pressed="true"] {
  background-size: 100% 100%;
}

/* Hover previews the fill, but only where hover is real. On phones,
   a tap would leave :hover stuck on. */
@media (hover: hover) {
  .clip-text:hover {
    background-size: 100% 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .clip-text { transition: none; }
}`,
  },
];

export const effect = (key: string) => EFFECTS.find((e) => e.key === key)!;

/** Every effect's CSS, scoped to its own sample class. */
export const EFFECT_STYLES = EFFECTS.map((e) =>
  e.css.replaceAll(".clip-text", `.ct-sample--${e.key}`),
).join("\n");
