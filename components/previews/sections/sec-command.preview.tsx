"use client";
import { SecCommand } from "@/components/sections/sec-command";
import { useCustomize } from "@/lib/customize";
export function SecCommandPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecCommand color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
