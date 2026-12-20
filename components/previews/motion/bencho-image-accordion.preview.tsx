"use client";
import "@/lib/bencho-tokens.css";
import { Accordion } from "@/components/motion/bencho-image-accordion";
export function BenchoImageAccordionPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Accordion />
    </div>
  );
}
