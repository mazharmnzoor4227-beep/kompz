"use client";
import { KitChat } from "@/components/app-kits/kit-chat";
import { useCustomize } from "@/lib/customize";
export function KitChatPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitChat color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
