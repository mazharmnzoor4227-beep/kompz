"use client";
import { SpringControlSuite } from "@/components/app-kits/spring-control-suite";
import { CUSTOMIZE_DEFAULTS, useCustomize } from "@/lib/customize";
export function SpringControlSuitePreview() {
  const c = useCustomize();
  return (
    <div className="flex w-full max-w-full justify-center overflow-hidden">
      <SpringControlSuite
        color={c.color === CUSTOMIZE_DEFAULTS.color ? undefined : c.color}
        size={c.size === CUSTOMIZE_DEFAULTS.size ? undefined : c.size}
        radius={c.radius === CUSTOMIZE_DEFAULTS.radius ? undefined : c.radius}
        speed={c.speed === CUSTOMIZE_DEFAULTS.speed ? undefined : c.speed}
        text={c.text === CUSTOMIZE_DEFAULTS.text ? undefined : c.text}
      />
    </div>
  );
}
