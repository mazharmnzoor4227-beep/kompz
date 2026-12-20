"use client";
import { DecisionInbox } from "@/components/agents/decision-inbox";
export function DecisionInboxPreview() {
  return <div style={{width:"min(480px,100%)"}}><DecisionInbox decisions={[{id:"1",title:"Deploy to production?",detail:"The build passed all checks.",primary:"Deploy",secondary:"Wait"},{id:"2",title:"Send the summary email?",detail:"Draft is ready for review.",primary:"Send",secondary:"Skip",collapsed:true}]} /></div>;
}
