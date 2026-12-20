"use client";
import { HoverCard } from "@/components/motion/hover-card";
export function HoverCardPreview() {
  return (
    <HoverCard
      content={
        <div style={{ padding: 4 }}>
          <strong>Ada Lovelace</strong>
          <div>Wrote the first published algorithm.</div>
        </div>
      }
    >
      <button
        type="button"
        style={{
          border: "1px solid #d4d4d8",
          borderRadius: 999,
          padding: "8px 14px",
          background: "transparent",
        }}
      >
        Ada Lovelace
      </button>
    </HoverCard>
  );
}
