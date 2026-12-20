"use client";
import { ExpandableCard } from "@/components/motion/arc-expandable-card";
import "@/lib/arc-foundation.css";
export function ArcExpandableCardPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><ExpandableCard title="Expandable Card" description="Tap to expand this card."><p style={{padding:"0 20px 20px"}}>The extra content lives inside the card and animates open with a spring.</p></ExpandableCard></div>;
}
