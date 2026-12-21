"use client";
import { TplAiChatProduct } from "@/components/templates/tpl-ai-chat-product";
import { useCustomize } from "@/lib/customize";
export function TplAiChatProductPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplAiChatProduct color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
