"use client";
import { SecOnboarding } from "@/components/sections/sec-onboarding";
import { useCustomize } from "@/lib/customize";
export function SecOnboardingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecOnboarding color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
