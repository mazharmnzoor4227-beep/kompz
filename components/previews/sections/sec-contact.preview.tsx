"use client";
import { SecContact } from "@/components/sections/sec-contact";
import { useCustomize } from "@/lib/customize";
export function SecContactPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecContact color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
