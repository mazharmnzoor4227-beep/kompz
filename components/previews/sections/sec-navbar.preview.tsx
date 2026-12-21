"use client";
import { SecNavbar } from "@/components/sections/sec-navbar";
import { useCustomize } from "@/lib/customize";
export function SecNavbarPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecNavbar color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
