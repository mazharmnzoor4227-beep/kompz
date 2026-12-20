"use client";
import { ElasticSlider } from "@/components/motion/arc-elastic-slider";
import "@/lib/arc-foundation.css";
export function ArcElasticSliderPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%",maxWidth:"100%",overflow:"hidden",padding:"0 16px",boxSizing:"border-box"}}><div style={{width:"min(240px,82%)"}}><ElasticSlider label="Volume" defaultValue={60} /></div></div>;
}
