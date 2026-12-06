"use client";

import { useState } from "react";
import Button from "../../../components/ui/Button";
import CodeBlock from "../../../components/ui/CodeBlock";

// The poppy from my Fiber Arts page. Zoomed in, the petals fill the word.
const PHOTO = "/fiber-arts/embroidery/sew19.webp";

const CROPS = [
  {
    key: "whole",
    label: "Whole photo",
    size: "cover",
    position: "center",
  },
  {
    key: "petals",
    label: "Zoom in on the petals",
    size: "300% auto",
    position: "50% 21%",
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
  const [crop, setCrop] = useState<(typeof CROPS)[number]>(CROPS[1]);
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
