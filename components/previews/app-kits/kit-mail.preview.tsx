"use client";
import { KitMail } from "@/components/app-kits/kit-mail";
import { useCustomize } from "@/lib/customize";
export function KitMailPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitMail color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
