"use client";
import { ImageCompare } from "@/components/motion/arc-image-compare";
import "@/lib/arc-foundation.css";
export function ArcImageComparePreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><ImageCompare before={<div style={{height:"100%",background:"linear-gradient(135deg,#334155,#0f172a)",display:"grid",placeItems:"center",color:"#fff"}}>Before</div>} after={<div style={{height:"100%",background:"linear-gradient(135deg,#a3e635,#166534)",display:"grid",placeItems:"center",color:"#052e16"}}>After</div>} /></div>;
}
