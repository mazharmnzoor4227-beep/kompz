"use client";
import { OnboardingChecklist } from "@/components/motion/arc-onboarding-checklist";
import "@/lib/arc-foundation.css";
export function ArcOnboardingChecklistPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(340px,100%)" }}>
        <OnboardingChecklist
          title="Get started"
          defaultCompleted={["1", "2"]}
          steps={[
            { id: "1", title: "Create a workspace" },
            { id: "2", title: "Invite a teammate" },
            { id: "3", title: "Ship the first page" },
          ]}
        />
      </div>
    </div>
  );
}
