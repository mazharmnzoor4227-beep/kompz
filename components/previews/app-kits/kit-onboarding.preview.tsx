"use client";
import { KitOnboarding } from "@/components/app-kits/kit-onboarding";
import { useCustomize } from "@/lib/customize";
export function KitOnboardingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitOnboarding color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
