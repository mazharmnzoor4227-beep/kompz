"use client";
import { SignaturePad } from "@/components/motion/arc-signature-pad";
import "@/lib/arc-foundation.css";
export function ArcSignaturePadPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <SignaturePad signer="Mazhar Ansari" />
    </div>
  );
}
