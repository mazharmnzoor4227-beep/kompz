"use client";
import { ImageGeneration } from "@/components/agents/libraries-dev/img-fx/index";
export function LibrariesImgFxPreview() {
  return <div style={{display:"grid",placeItems:"center",width:"100%",minHeight:160}}><ImageGeneration preset="pixels-organic"><div style={{width:240,height:160,borderRadius:16,background:"linear-gradient(135deg,#7c3aed,#06b6d4)"}} /></ImageGeneration></div>;
}
