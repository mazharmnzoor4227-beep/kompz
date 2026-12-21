"use client";
import { SecFaq } from "@/components/sections/sec-faq";
import { useCustomize } from "@/lib/customize";
export function SecFaqPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecFaq color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
