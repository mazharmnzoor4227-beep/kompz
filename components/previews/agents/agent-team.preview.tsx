"use client";
import { AgentTeam } from "@/components/agents/agent-team";
function face(fill: string) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="40" fill="${fill}"/></svg>`)}`;
}
export function AgentTeamPreview() {
  return <div style={{width:"min(460px,100%)"}}><AgentTeam members={[{role:"Research",avatar:face("#93c5fd"),tools:["gmail"]},{role:"Writer",avatar:face("#86efac"),tools:["slack"]},{role:"Review",avatar:face("#fcd34d"),tools:["hubspot"]}]} /></div>;
}
