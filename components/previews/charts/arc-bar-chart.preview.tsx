"use client";
import { BarChart } from "@/components/charts/arc-bar-chart";
import "@/lib/arc-foundation.css";
export function ArcBarChartPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><div style={{width:"min(480px,100%)"}}><BarChart period="This week" label="Orders this week" data={[{key:"mon",label:"Monday",axisLabel:"Mon",value:42},{key:"tue",label:"Tuesday",axisLabel:"Tue",value:58},{key:"wed",label:"Wednesday",axisLabel:"Wed",value:37},{key:"thu",label:"Thursday",axisLabel:"Thu",value:71},{key:"fri",label:"Friday",axisLabel:"Fri",value:64},{key:"sat",label:"Saturday",axisLabel:"Sat",value:89}]} /></div></div>;
}
