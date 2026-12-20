"use client";
import { JsonViewer } from "@/components/motion/arc-json-viewer";
import "@/lib/arc-foundation.css";
export function ArcJsonViewerPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(380px,100%)" }}>
        <JsonViewer data={{ name: "Kompz", round: 2, tags: ["motion", "registry"] }} />
      </div>
    </div>
  );
}
