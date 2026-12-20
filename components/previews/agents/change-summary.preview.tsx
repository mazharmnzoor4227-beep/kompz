"use client";
import { ChangeSummary } from "@/components/agents/change-summary";
export function ChangeSummaryPreview() {
  return <div style={{width:"100%",maxWidth:460}}><ChangeSummary period="This week" changes={[{label:"Orders",change:"Up 12% to 148",tone:"good"},{label:"Bounce rate",change:"Down 3% to 41%",tone:"good",direction:"down"},{label:"Ad spend",change:"Up 8% to Rs 24,000",tone:"bad"}]} /></div>;
}
