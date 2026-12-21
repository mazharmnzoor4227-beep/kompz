"use client";
import { TplJobBoard } from "@/components/templates/tpl-job-board";
import { useCustomize } from "@/lib/customize";
export function TplJobBoardPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplJobBoard color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
