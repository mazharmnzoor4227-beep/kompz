"use client";
import { ScrollArea } from "@/components/motion/scroll-area";
export function ScrollAreaPreview() {
  return <div style={{width:"min(320px,100%)"}}><ScrollArea maxHeight={200} fade type="always">{Array.from({length:16},(_,i)=><div key={i} style={{padding:"10px 12px",borderBottom:"1px solid #eee"}}>Release note {i+1}</div>)}</ScrollArea></div>;
}
