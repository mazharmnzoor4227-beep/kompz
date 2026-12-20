"use client";

import { usePathname } from "@/lib/navigation";
import { PlatformSwitch } from "@/components/app/docs/native/platform-switch";
import { SponsorCard } from "@/components/app/docs/sponsor-card";
import { hasPlatformSwitch } from "@/lib/component-paths";

export function RightSidebar() {
  // Every component and category page offers the switch, so a reader who
  // chose React Native can always get back to the web docs.
  const pathname = usePathname();
  const isComponentPage = hasPlatformSwitch(pathname);

  return (
    <>
      {isComponentPage ? <PlatformSwitch layout="block" className="mb-3" /> : null}
      <SponsorCard />
    </>
  );
}
