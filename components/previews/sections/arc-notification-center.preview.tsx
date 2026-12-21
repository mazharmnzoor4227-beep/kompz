"use client";
import { ArcNotificationCenter } from "@/components/sections/arc-notification-center";
export function ArcNotificationCenterPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-start justify-center overflow-hidden pt-6">
      <ArcNotificationCenter />
    </div>
  );
}
