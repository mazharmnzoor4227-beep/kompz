"use client";
import { SecHowItWorks } from "@/components/sections/sec-how-it-works";
import { useCustomize } from "@/lib/customize";
export function SecHowItWorksPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecHowItWorks color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
