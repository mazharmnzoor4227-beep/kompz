"use client";
import { CardStack } from "@/components/motion/arc-card-stack";
import "@/lib/arc-foundation.css";
export function ArcCardStackPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><CardStack items={[{id:"1",t:"Lisbon",d:"Trams, tiles and custard tarts."},{id:"2",t:"Kyoto",d:"Temples and quiet lanes."},{id:"3",t:"Marrakech",d:"Souks and warm evenings."}]} getKey={(i)=>i.id} getLabel={(i)=>i.t} renderCard={(i)=>(<div style={{padding:24}}><div style={{fontSize:22,fontWeight:600}}>{i.t}</div><p style={{opacity:.7}}>{i.d}</p></div>)} /></div>;
}
