"use client";
import { SecAuthSignup } from "@/components/sections/sec-auth-signup";
import { useCustomize } from "@/lib/customize";
export function SecAuthSignupPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecAuthSignup color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
