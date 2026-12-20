"use client";
import { Skeleton, ShimmerText } from "@/components/motion/shimmer-loader";
export function ShimmerLoaderPreview() {
  return <div style={{width:"100%",maxWidth:380,display:"grid",gap:12}}><Skeleton width="70%" height={18} /><Skeleton width="100%" height={12} /><Skeleton width="85%" height={12} /><ShimmerText>Loading your components…</ShimmerText></div>;
}
