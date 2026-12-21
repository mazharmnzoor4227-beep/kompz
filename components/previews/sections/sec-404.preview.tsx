"use client";
import { Sec404 } from "@/components/sections/sec-404";
import { useCustomize } from "@/lib/customize";
export function Sec404Preview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <Sec404 color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
