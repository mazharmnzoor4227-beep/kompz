"use client";
import { SecFooter } from "@/components/sections/sec-footer";
import { useCustomize } from "@/lib/customize";
export function SecFooterPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecFooter color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
