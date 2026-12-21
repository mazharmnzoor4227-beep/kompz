"use client";
import "@/lib/bencho-tokens.css";
import { StepPlayer } from "@/components/motion/bencho-step-player";
export function BenchoStepPlayerPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <StepPlayer />
    </div>
  );
}
