"use client";
import { useState } from "react";
import { BillingToggle } from "@/components/motion/arc-billing-toggle";
import "@/lib/arc-foundation.css";
export function ArcBillingTogglePreview() {
  const [value, setValue] = useState("monthly");
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <BillingToggle value={value} onValueChange={setValue} />
    </div>
  );
}
