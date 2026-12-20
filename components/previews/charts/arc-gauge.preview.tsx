"use client";
import { Gauge } from "@/components/charts/arc-gauge";
import "@/lib/arc-foundation.css";
export function ArcGaugePreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><Gauge value={72} label="Store health" detail="of 100" /></div>;
}
