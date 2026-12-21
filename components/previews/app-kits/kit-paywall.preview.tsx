"use client";
import { KitPaywall } from "@/components/app-kits/kit-paywall";
import { useCustomize } from "@/lib/customize";
export function KitPaywallPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitPaywall color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
