"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { AnnouncementBar } from "@/components/arc-blocks/components/announcement-bar/announcement-bar";
import "@/lib/arc-foundation.css";

export interface ArcAnnouncementBarProps {
  /** Extra classes on the root. */
  className?: string;
}

const messages = [
  { id: "launch", message: "Round 3 heroes and sections are live.", action: { label: "Browse", href: "/hero-sections" } },
  { id: "kits", message: "App UI kits now switch tabs inside a phone frame.", action: { label: "Open kits", href: "/app-kits" } },
];

/** A banner that rotates messages and dismisses. */
export function ArcAnnouncementBar({ className }: ArcAnnouncementBarProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <AnnouncementBar messages={messages} controls dismissible />
    </div>
  );
}
