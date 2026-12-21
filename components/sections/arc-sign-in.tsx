"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { SignIn } from "@/components/arc-blocks/blocks/sign-in/sign-in";
import "@/lib/arc-foundation.css";

export interface ArcSignInProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A sign in card that morphs through email and code. */
export function ArcSignIn({ className }: ArcSignInProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <SignIn />
    </div>
  );
}
