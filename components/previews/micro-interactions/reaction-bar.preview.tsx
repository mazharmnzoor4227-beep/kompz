"use client";
import { ReactionBar } from "@/components/motion/reaction-bar";
export function ReactionBarPreview() {
  return <ReactionBar reactions={{like:{count:128},comment:{count:24},repost:{count:9},share:{count:4}}} />;
}
