"use client";
import { useState } from "react";
import { ReorderableList } from "@/components/motion/arc-reorderable-list";
import "@/lib/arc-foundation.css";
export function ArcReorderableListPreview() {
  const [items, setItems] = useState([
    { id: "a", title: "Research" },
    { id: "b", title: "Design" },
    { id: "c", title: "Ship" },
  ]);
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(320px,100%)" }}>
        <ReorderableList items={items} onReorder={setItems} />
      </div>
    </div>
  );
}
