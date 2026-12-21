"use client";
import { SecSearchResults } from "@/components/sections/sec-search-results";
import { useCustomize } from "@/lib/customize";
export function SecSearchResultsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecSearchResults color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
