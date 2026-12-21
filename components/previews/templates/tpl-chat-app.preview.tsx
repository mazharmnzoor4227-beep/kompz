"use client";
import { TplChatApp } from "@/components/templates/tpl-chat-app";
import { useCustomize } from "@/lib/customize";
export function TplChatAppPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplChatApp color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
