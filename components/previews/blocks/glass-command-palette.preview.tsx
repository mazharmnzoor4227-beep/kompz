"use client";
import { GlassCommandPalette } from "@/components/blocks/glass-command-palette";
import { CUSTOMIZE_DEFAULTS, useCustomize } from "@/lib/customize";
export function GlassCommandPalettePreview() {
  const c = useCustomize();
  return (
    <div className="flex w-full max-w-full justify-center overflow-hidden">
      <GlassCommandPalette
        color={c.color === CUSTOMIZE_DEFAULTS.color ? undefined : c.color}
        size={c.size === CUSTOMIZE_DEFAULTS.size ? undefined : c.size}
        radius={c.radius === CUSTOMIZE_DEFAULTS.radius ? undefined : c.radius}
        speed={c.speed === CUSTOMIZE_DEFAULTS.speed ? undefined : c.speed}
        text={c.text === CUSTOMIZE_DEFAULTS.text ? undefined : c.text}
      />
    </div>
  );
}
