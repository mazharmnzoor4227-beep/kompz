"use client";
import "@/lib/bencho-tokens.css";
import { ActionNode } from "@/components/agents/bencho-action-node";
export function BenchoActionNodePreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <ActionNode />
    </div>
  );
}
