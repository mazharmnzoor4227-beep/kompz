"use client";
import { SecEmptyState } from "@/components/sections/sec-empty-state";
import { useCustomize } from "@/lib/customize";
export function SecEmptyStatePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecEmptyState color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
