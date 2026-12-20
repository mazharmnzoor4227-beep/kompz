"use client";
import { ProfileMenu } from "@/components/motion/profile-menu";
export function ProfileMenuPreview() {
  return <div style={{width:"min(320px,100%)"}}><ProfileMenu name="Mazhar Ansari" email="hello@kompz.dev" setup={{done:2,total:4,next:"Add a photo"}} /></div>;
}
