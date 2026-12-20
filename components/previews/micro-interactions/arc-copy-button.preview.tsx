"use client";
import { CopyButton } from "@/components/motion/arc-copy-button";
import "@/lib/arc-foundation.css";
export function ArcCopyButtonPreview() {
  return <div className="arc-scope" style={{display:"grid",placeItems:"center",width:"100%"}}><CopyButton value="npx shadcn@latest add @kompz/arc-copy-button" label="Copy install" /></div>;
}
