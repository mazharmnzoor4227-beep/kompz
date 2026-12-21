"use client";
import { SecTestimonialWall } from "@/components/sections/sec-testimonial-wall";
import { useCustomize } from "@/lib/customize";
export function SecTestimonialWallPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecTestimonialWall color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
