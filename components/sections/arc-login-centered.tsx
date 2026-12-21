"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { LoginCentered } from "@/components/arc-blocks/blocks/login-centered/login-centered";
import "@/lib/arc-foundation.css";

export interface ArcLoginCenteredProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A passkey-first login card. */
export function ArcLoginCentered({ className }: ArcLoginCenteredProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <LoginCentered />
    </div>
  );
}
