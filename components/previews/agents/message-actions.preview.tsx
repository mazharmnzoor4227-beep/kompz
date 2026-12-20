"use client";
import { MessageActions } from "@/components/agents/message-actions";
export function MessageActionsPreview() {
  return <div style={{width:"100%",maxWidth:460}}><p style={{margin:"0 0 8px"}}>Your store is live and orders are open.</p><MessageActions text="Your store is live and orders are open." versions={3} quiet={false} /></div>;
}
