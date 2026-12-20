"use client";
import { VoiceBeam } from "@/components/agents/libraries-dev/voice-glow/index";
export function LibrariesVoiceGlowPreview() {
  return <div style={{display:"grid",placeItems:"center",width:"100%",minHeight:160}}><VoiceBeam><div style={{padding:"16px 24px",color:"#fff"}}>Voice Glow</div></VoiceBeam></div>;
}
