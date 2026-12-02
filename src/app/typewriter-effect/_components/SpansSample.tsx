"use client";

import { useState } from "react";
import Button from "../../../components/ui/Button";
import TypeLede from "./TypeLede";
import "./typewriter.css";

/** Using spans and delays demo. Letter-by-letter typing in the body font. Types once; Replay restarts it. */
export default function SpansSample({ text }: { text: string }) {
  const [run, setRun] = useState(0);
  return (
    <div className="tw-stage tw-stage--short tw-stage--spans">
      {/* A new key remounts the letters, which restarts their animations. */}
      <p key={run} className="tw-spans-line">
        <TypeLede lines={[{ text }]} />
      </p>
      <Button size="sm" variant="secondary" tone="pink" onClick={() => setRun((n) => n + 1)}>
        Replay
      </Button>
    </div>
  );
}
