"use client";
import { SecBanner } from "@/components/sections/sec-banner";
import { useCustomize } from "@/lib/customize";
export function SecBannerPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecBanner color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
