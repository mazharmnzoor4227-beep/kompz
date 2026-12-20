"use client";
import { Skeleton } from "@/components/motion/skeleton";
export function SkeletonPreview() {
  return <div style={{width:"100%",maxWidth:380,display:"grid",gap:12}}><Skeleton width="55%" height={20} /><Skeleton height={12} /><Skeleton width="88%" height={12} /><Skeleton width="40%" height={12} /></div>;
}
