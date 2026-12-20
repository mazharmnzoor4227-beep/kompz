"use client";
import { EmptyState } from "@/components/motion/empty-state";
export function EmptyStatePreview() {
  return <div style={{width:"100%",maxWidth:420}}><EmptyState title="No orders yet" text="New orders will appear here as soon as customers check out." /></div>;
}
