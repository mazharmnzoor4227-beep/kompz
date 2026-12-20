"use client";
import { CoverFlow } from "@/components/motion/cover-flow";
const covers = ["Atlas","Nova","Lumen","Orbit","Pebble"].map((title,i)=>({id:title,title,subtitle:"Kompz",cover:<div style={{width:"100%",height:"100%",display:"grid",placeItems:"center",background:`hsl(${210+i*18} 55% 42%)`,color:"#fff",fontWeight:700}}>{title}</div>}));
export function CoverFlowPreview() {
  return <div style={{width:"min(460px,100%)"}}><CoverFlow items={covers} itemWidth={160} itemHeight={160} /></div>;
}
