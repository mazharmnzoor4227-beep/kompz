"use client";
import { SmartRecommendation } from "@/components/agents/smart-recommendation";
export function SmartRecommendationPreview() {
  return <div style={{width:"100%",maxWidth:460}}><SmartRecommendation options={[{id:"a",label:"Incremental sync",reason:"Only changed rows move, so syncs finish in seconds.",signal:3},{id:"b",label:"Full sync nightly",reason:"Simpler, but stale all day.",signal:1}]} /></div>;
}
