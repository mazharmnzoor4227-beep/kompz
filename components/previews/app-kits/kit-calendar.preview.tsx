"use client";
import { KitCalendar } from "@/components/app-kits/kit-calendar";
import { useCustomize } from "@/lib/customize";
export function KitCalendarPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitCalendar color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
