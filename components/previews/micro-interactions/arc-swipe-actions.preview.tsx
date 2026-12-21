"use client";
import { SwipeActions, SwipeActionsRow } from "@/components/motion/arc-swipe-actions";
import "@/lib/arc-foundation.css";
export function ArcSwipeActionsPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(340px,100%)" }}>
        <SwipeActions label="Inbox">
          <SwipeActionsRow
            label="Design review"
            trailing={[
              { label: "Archive", icon: "A", onSelect: () => undefined },
              { label: "Delete", icon: "D", tone: "danger", onSelect: () => undefined },
            ]}
          >
            Design review
          </SwipeActionsRow>
        </SwipeActions>
      </div>
    </div>
  );
}
