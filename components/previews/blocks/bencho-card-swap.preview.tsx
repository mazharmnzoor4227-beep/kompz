"use client";
import "@/lib/bencho-tokens.css";
import { CardSwap } from "@/components/motion/bencho-card-swap";
export function BenchoCardSwapPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <CardSwap />
    </div>
  );
}
