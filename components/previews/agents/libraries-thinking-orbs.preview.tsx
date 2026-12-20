"use client";
import { ThinkingOrb } from "@/components/agents/libraries-dev/thinking-orbs/index";
export function LibrariesThinkingOrbsPreview() {
  return <div style={{display:"grid",placeItems:"center",width:"100%",minHeight:160}}><div style={{display:"flex",gap:16}}><ThinkingOrb state="searching" size={64} /><ThinkingOrb state="working" size={64} /></div></div>;
}
