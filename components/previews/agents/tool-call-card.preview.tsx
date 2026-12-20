"use client";
import { ToolCallCard } from "@/components/agents/tool-call-card";
export function ToolCallCardPreview() {
  return <div style={{width:"min(480px,100%)"}}><ToolCallCard name="search_web" summary="Searched the web for component libraries" status="success" duration={2400} args={{query:"animated react components"}} result={{found:12}} /></div>;
}
