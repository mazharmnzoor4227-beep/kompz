"use client";
import { ExpandingSearch } from "@/components/motion/arc-expanding-search";
import "@/lib/arc-foundation.css";
export function ArcExpandingSearchPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 180 }}>
      <div style={{ width: "min(240px,100%)" }}>
        <ExpandingSearch
          anchor="start"
          label="Search projects"
          items={[
            { id: "1", title: "Kompz site", meta: "Docs", group: "Projects" },
            { id: "2", title: "Registry", meta: "Install", group: "Projects" },
            { id: "3", title: "Changelog", meta: "Ship notes", group: "Pages" },
          ]}
        />
      </div>
    </div>
  );
}
