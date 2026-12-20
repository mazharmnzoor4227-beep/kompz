"use client";
import { ChatThread } from "@/components/agents/arc-chat-thread";
import "@/lib/arc-foundation.css";
export function ArcChatThreadPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><div style={{width:"min(480px,100%)",height:380}}><ChatThread participants={[{id:"me",name:"You"},{id:"ai",name:"Agent"}]} currentUserId="me" defaultMessages={[{id:"1",authorId:"ai",text:"Assalamualaikum! Main aap ke liye website bana dun?",createdAt:Date.now()-120000},{id:"2",authorId:"me",text:"Haan, components page se shuru karo.",createdAt:Date.now()-60000}]} /></div></div>;
}
