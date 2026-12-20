"use client";
import { BotAvatar } from "@/components/agents/libraries-dev/bot-avatars/index";
export function LibrariesBotAvatarsPreview() {
  return <div style={{display:"grid",placeItems:"center",width:"100%",minHeight:220,padding:"48px 16px 24px",boxSizing:"border-box",overflow:"visible"}}><div style={{display:"flex",gap:32}}><BotAvatar type="clover" state="working" size={88} /><BotAvatar type="mech" state="default" size={88} /></div></div>;
}
