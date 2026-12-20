"use client";
import { CommentThread } from "@/components/agents/comment-thread";
export function CommentThreadPreview() {
  return <div style={{width:"100%",maxWidth:520}}><CommentThread title="Launch thread" currentUser={{name:"Mazhar Ansari"}} assistant={{name:"Koda",assistant:true}} messages={[{id:"1",author:{name:"Ayesha Khan"},createdAt:Date.now()-3600000,text:"Can the agent deploy this tonight?"},{id:"2",author:{name:"Koda",assistant:true},createdAt:Date.now()-1800000,text:"Deployed and verified live.",status:"Deploy finished",details:["Build passed","Live link checked"]}]} /></div>;
}
