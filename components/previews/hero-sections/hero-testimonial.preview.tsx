"use client";
import { HeroTestimonial } from "@/components/heroes/hero-testimonial";
import { useCustomize } from "@/lib/customize";
export function HeroTestimonialPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroTestimonial color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
