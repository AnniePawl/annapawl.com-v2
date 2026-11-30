export type Effect = {
  key: string;
  word: string;
  /** Full CSS for the effect, written against `.clip-text` so it reads like real code. */
  css: string;
};

export const EFFECTS: Effect[] = [
  {
    key: "gradient",
    word: "Gradient",
    css: `.clip-text {
  background: linear-gradient(90deg, var(--pink-bold), var(--marigold-bold));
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
    var(--green-bold) 0 6px,
    var(--sky-bold) 0 12px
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
    linear-gradient(90deg, color-mix(in srgb, var(--pink-bold) 50%, transparent) 50%, transparent 0),
    linear-gradient(color-mix(in srgb, var(--pink-bold) 50%, transparent) 50%, transparent 0),
    var(--pink-soft);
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
    linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0),
    linear-gradient(45deg, var(--teal-bold) 25%, transparent 0 75%, var(--teal-bold) 0)
      8px 8px,
    var(--lime-soft);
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
    var(--iris-bold) 40%,
    var(--iris-soft) 50%,
    var(--iris-bold) 60%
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
    key: "fill",
    word: "Fill me",
    css: `.clip-text {
  background: linear-gradient(var(--coral-bold), var(--coral-bold)) 0 0 / 0% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--coral-bold);
  transition: background-size 0.6s ease;
}

.clip-text:hover,
.clip-text:focus-visible,
.clip-text[aria-pressed="true"] {
  background-size: 100% 100%;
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
