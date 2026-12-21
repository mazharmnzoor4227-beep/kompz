"use client";
import { KitBanking } from "@/components/app-kits/kit-banking";
import { useCustomize } from "@/lib/customize";
export function KitBankingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitBanking color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
