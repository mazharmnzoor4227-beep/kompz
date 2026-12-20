"use client";
import { Streamgraph } from "@/components/charts/arc-streamgraph";
import "@/lib/arc-foundation.css";
const series = [
  { key: "chat", label: "Chat" },
  { key: "mail", label: "Mail" },
  { key: "docs", label: "Docs" },
];
const data = ["W1", "W2", "W3", "W4", "W5", "W6"].map((key, i) => ({
  key,
  label: `Week ${i + 1}`,
  axisLabel: key,
  values: { chat: 20 + i * 4, mail: 16 + (i % 3) * 5, docs: 10 + i * 2 },
}));
export function ArcStreamgraphPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(480px,100%)" }}>
        <Streamgraph label="Support tickets by topic" unit="tickets" series={series} data={data} />
      </div>
    </div>
  );
}
