"use client";
import { TextReveal } from "@/components/motion/arc-text-reveal";
import "@/lib/arc-foundation.css";
export function ArcTextRevealPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><TextReveal text="Words that rise in one by one" /></div>;
}
