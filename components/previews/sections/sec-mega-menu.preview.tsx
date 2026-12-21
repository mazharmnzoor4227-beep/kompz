"use client";
import { SecMegaMenu } from "@/components/sections/sec-mega-menu";
import { useCustomize } from "@/lib/customize";
export function SecMegaMenuPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecMegaMenu color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
