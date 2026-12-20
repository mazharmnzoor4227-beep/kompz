"use client";
import { BorderBeam } from "@/components/motion/libraries-dev/border-beam/index";
export function LibrariesBorderBeamPreview() {
  return <div style={{display:"grid",placeItems:"center",width:"100%",minHeight:160}}><BorderBeam><div style={{padding:32,borderRadius:16,background:"#1d1d1d",color:"#fff"}}>Border Beam</div></BorderBeam></div>;
}
