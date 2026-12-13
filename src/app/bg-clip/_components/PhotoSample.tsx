"use client";

import { useState } from "react";
import Button from "../../../components/ui/Button";
import CodeBlock from "../../../components/ui/CodeBlock";

// "Yellow flower field under blue sky" by Levan Badzgaradze on Unsplash
// (Unsplash License), hotlinked from Unsplash's CDN rather than added to
// the repo. Whole, the letters split into sky and flowers. Zoomed in,
// the flowers fill the word.
// https://unsplash.com/photos/yellow-flower-field-under-blue-sky-during-daytime-xoeljsx5CD4
const PHOTO = "https://images.unsplash.com/photo-1618813690183-c8a0e5de80f0?w=1600&q=80&auto=format";

const CROPS = [
  {
    key: "whole",
    label: "Whole photo",
    size: "cover",
    position: "center",
  },
  {
    key: "flowers",
    label: "Zoom in on the flowers",
    size: "200% auto",
    position: "50% 85%",
  },
] as const;

const css = (size: string, position: string) => `.clip-text {
  /* A readable color in case the photo doesn't load. */
  background-color: var(--coral-bold);
  background-image: url("${PHOTO}");
  background-size: ${size};
  background-position: ${position};
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`;

/** A word filled with a photo, with buttons to change which part shows. */
export default function PhotoSample() {
  const [crop, setCrop] = useState<(typeof CROPS)[number]>(CROPS[0]);
  return (
    <>
      <div className="ct-stage ct-stage--photo">
        <p
          className="ct-sample ct-sample--photo"
          style={{
            backgroundImage: `url("${PHOTO}")`,
            backgroundSize: crop.size,
            backgroundPosition: crop.position,
          }}
        >
          Bloom
        </p>
        <div className="ct-photo-controls" role="group" aria-label="Which part of the photo">
          {CROPS.map((c) => (
            <Button
              key={c.key}
              size="sm"
              variant="secondary"
              tone="green"
              aria-pressed={crop.key === c.key}
              onClick={() => setCrop(c)}
            >
              {c.label}
            </Button>
          ))}
        </div>
      </div>
      <CodeBlock code={css(crop.size, crop.position)} />
    </>
  );
}
