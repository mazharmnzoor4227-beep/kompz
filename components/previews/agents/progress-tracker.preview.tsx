"use client";
import { ProgressTracker } from "@/components/agents/progress-tracker";
export function ProgressTrackerPreview() {
  return <div style={{width:"100%",maxWidth:420}}><ProgressTracker autoPlay steps={[{id:"1",label:"Connect store",done:true},{id:"2",label:"Add products",done:true},{id:"3",label:"Set delivery areas"},{id:"4",label:"Publish"}]} /></div>;
}
