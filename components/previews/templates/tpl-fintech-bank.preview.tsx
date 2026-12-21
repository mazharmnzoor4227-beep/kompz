"use client";
import { TplFintechBank } from "@/components/templates/tpl-fintech-bank";
import { useCustomize } from "@/lib/customize";
export function TplFintechBankPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplFintechBank color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
