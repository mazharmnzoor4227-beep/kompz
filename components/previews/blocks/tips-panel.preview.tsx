"use client";
import { TipsPanel } from "@/components/motion/tips-panel";
export function TipsPanelPreview() {
  return <div style={{width:"min(420px,100%)"}}><TipsPanel title="Tips" tips={[{id:"1",title:"Copy the source",description:"Every component ships as copy-paste source.",action:"Copy"},{id:"2",title:"Try the preview",description:"Use the live tile before you install.",action:"Open",primary:true}]} /></div>;
}
