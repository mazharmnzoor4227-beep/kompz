"use client";
import { TeamInvite } from "@/components/agents/team-invite";
function face(fill: string) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="40" fill="${fill}"/></svg>`)}`;
}
export function TeamInvitePreview() {
  return <div style={{width:"min(460px,100%)"}}><TeamInvite avatars={[{src:face("#93c5fd"),name:"Ada"},{src:face("#86efac"),name:"Alan"},{src:face("#fcd34d"),name:"Grace"}]} /></div>;
}
