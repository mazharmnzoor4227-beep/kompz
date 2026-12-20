"use client";
import { Sparkline } from "@/components/charts/arc-sparkline";
import "@/lib/arc-foundation.css";
export function ArcSparklinePreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><Sparkline data={[12,18,15,24,21,30,28,36]} label="Revenue" value="Rs 36k" change="+18%" /></div>;
}
