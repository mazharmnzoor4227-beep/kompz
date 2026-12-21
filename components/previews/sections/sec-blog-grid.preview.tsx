"use client";
import { SecBlogGrid } from "@/components/sections/sec-blog-grid";
import { useCustomize } from "@/lib/customize";
export function SecBlogGridPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecBlogGrid color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
