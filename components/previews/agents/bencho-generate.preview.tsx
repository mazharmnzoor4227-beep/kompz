"use client";
import "@/lib/bencho-tokens.css";
import { Generate } from "@/components/agents/bencho-generate";
export function BenchoGeneratePreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Generate />
    </div>
  );
}
