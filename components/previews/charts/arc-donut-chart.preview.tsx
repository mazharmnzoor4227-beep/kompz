"use client";
import { DonutChart } from "@/components/charts/arc-donut-chart";
import "@/lib/arc-foundation.css";
export function ArcDonutChartPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><DonutChart label="Traffic sources" data={[{key:"search",label:"Search",value:46},{key:"social",label:"Social",value:28},{key:"direct",label:"Direct",value:17},{key:"email",label:"Email",value:9}]} /></div>;
}
