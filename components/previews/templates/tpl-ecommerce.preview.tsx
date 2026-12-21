"use client";
import { TplEcommerce } from "@/components/templates/tpl-ecommerce";
import { useCustomize } from "@/lib/customize";
export function TplEcommercePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplEcommerce color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
