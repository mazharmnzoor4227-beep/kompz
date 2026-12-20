"use client";
import { Rating } from "@/components/motion/arc-rating";
import "@/lib/arc-foundation.css";
export function ArcRatingPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><Rating label="Rate this component" defaultValue={4} /></div>;
}
