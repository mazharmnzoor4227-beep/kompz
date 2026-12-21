"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { NotificationCenter } from "@/components/arc-blocks/components/notification-center/notification-center";
import "@/lib/arc-foundation.css";

export interface ArcNotificationCenterProps {
  /** Extra classes on the root. */
  className?: string;
}

const notifications = [
  { id: "1", title: "Preview ready", description: "The live template finished rendering.", time: "2m", read: false },
  { id: "2", title: "Copy prompt", description: "The prompt includes the current customize values.", time: "1h", read: false },
  { id: "3", title: "Source copied", description: "Standalone code is on the clipboard.", time: "Yesterday", read: true },
];

/** A notification center with read state. */
export function ArcNotificationCenter({ className }: ArcNotificationCenterProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <NotificationCenter notifications={notifications} />
    </div>
  );
}
