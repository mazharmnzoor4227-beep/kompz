"use client";
import { Separator } from "@/components/motion/separator";
export function SeparatorPreview() {
  return <div style={{width:"min(320px,100%)",display:"grid",gap:16}}><div>Account</div><Separator label="or" /><div>Continue with email</div><div style={{display:"flex",alignItems:"center",gap:12,height:24}}><span>Edit</span><Separator orientation="vertical" /><span>Share</span></div></div>;
}
