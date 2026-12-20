"use client";
import "@/lib/bencho-tokens.css";
import { SlideConfirm } from "@/components/motion/bencho-slide-confirm";
export function BenchoSlideConfirmPreview() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <SlideConfirm />
    </div>
  );
}
