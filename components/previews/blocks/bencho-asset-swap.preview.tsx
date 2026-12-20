"use client";
import "@/lib/bencho-tokens.css";
import { Swap } from "@/components/motion/bencho-asset-swap";
export function BenchoAssetSwapPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Swap />
    </div>
  );
}
