"use client";
import { SecProfile } from "@/components/sections/sec-profile";
import { useCustomize } from "@/lib/customize";
export function SecProfilePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecProfile color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
