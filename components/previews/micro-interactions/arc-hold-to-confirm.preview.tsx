"use client";
import { HoldToConfirm } from "@/components/motion/arc-hold-to-confirm";
import "@/lib/arc-foundation.css";
export function ArcHoldToConfirmPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><HoldToConfirm label="Hold to delete" onConfirm={()=>{}} /></div>;
}
