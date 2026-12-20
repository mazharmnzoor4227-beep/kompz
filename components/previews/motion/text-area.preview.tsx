"use client";
import { TextArea } from "@/components/motion/text-area";
export function TextAreaPreview() {
  return <div style={{width:"min(360px,100%)"}}><TextArea label="Note" hint="Markdown is fine." counter maxLength={200} defaultValue="Ship the remaining free components." /></div>;
}
