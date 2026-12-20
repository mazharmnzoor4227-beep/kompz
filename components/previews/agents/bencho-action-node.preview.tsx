"use client";
import { ActionNode } from "@/components/agents/bencho-action-node";
export function BenchoActionNodePreview() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <ActionNode />
    </div>
  );
}
