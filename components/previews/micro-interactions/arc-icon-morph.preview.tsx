"use client";
import { useState } from "react";
import { PlayPauseIcon } from "@/components/motion/arc-icon-morph";
import "@/lib/arc-foundation.css";
export function ArcIconMorphPreview() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <button type="button" onClick={() => setPlaying((v) => !v)} aria-pressed={playing} style={{ background: "transparent", border: 0, cursor: "pointer" }}>
        <PlayPauseIcon state={playing} />
      </button>
    </div>
  );
}
