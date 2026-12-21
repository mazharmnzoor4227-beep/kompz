"use client";
import { SecCookie } from "@/components/sections/sec-cookie";
import { useCustomize } from "@/lib/customize";
export function SecCookiePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecCookie color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
