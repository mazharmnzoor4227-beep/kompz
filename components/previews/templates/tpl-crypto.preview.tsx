"use client";
import { TplCrypto } from "@/components/templates/tpl-crypto";
import { useCustomize } from "@/lib/customize";
export function TplCryptoPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplCrypto color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
