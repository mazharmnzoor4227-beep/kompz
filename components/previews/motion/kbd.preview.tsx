"use client";
import { Kbd } from "@/components/motion/kbd";
export function KbdPreview() {
  return <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><Kbd keys={["mod","K"]} size="md" /><Kbd keys="esc" size="md" /><Kbd keys={["shift","enter"]} size="md" /></div>;
}
