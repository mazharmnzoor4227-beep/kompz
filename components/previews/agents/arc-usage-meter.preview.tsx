"use client";
import { UsageMeter } from "@/components/agents/arc-usage-meter";
import "@/lib/arc-foundation.css";
export function ArcUsageMeterPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(360px,100%)" }}>
        <UsageMeter
          label="Token allowance"
          limit={100}
          unit="k"
          segments={[
            { id: "chat", label: "Chat", value: 42 },
            { id: "tools", label: "Tools", value: 18 },
            { id: "files", label: "Files", value: 11 },
          ]}
        />
      </div>
    </div>
  );
}
