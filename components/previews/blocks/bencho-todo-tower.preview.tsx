"use client";
import "@/lib/bencho-tokens.css";
import { Tower } from "@/components/motion/bencho-todo-tower";
export function BenchoTodoTowerPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Tower />
    </div>
  );
}
