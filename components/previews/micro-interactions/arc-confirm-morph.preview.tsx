"use client";
import { ConfirmMorph } from "@/components/motion/arc-confirm-morph";
import "@/lib/arc-foundation.css";
export function ArcConfirmMorphPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <ConfirmMorph label="Delete project" />
    </div>
  );
}
