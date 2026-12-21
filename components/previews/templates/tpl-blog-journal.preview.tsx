"use client";
import { TplBlogJournal } from "@/components/templates/tpl-blog-journal";
import { useCustomize } from "@/lib/customize";
export function TplBlogJournalPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplBlogJournal color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
