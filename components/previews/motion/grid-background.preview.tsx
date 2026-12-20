"use client";
import { GridBackground } from "@/components/motion/grid-background";
export function GridBackgroundPreview() {
  return <div style={{width:"100%",height:260,position:"relative",overflow:"hidden",borderRadius:16}}><GridBackground><div style={{display:"grid",placeItems:"center",height:260,fontWeight:600}}>Grid Background</div></GridBackground></div>;
}
