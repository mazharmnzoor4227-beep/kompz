import { useTranslations } from "use-intl";
import { CustomizePanel } from "@/components/app/docs/customize-panel";
import { PreviewCard } from "@/components/app/docs/preview-card";
import { ViewportToggle } from "@/components/app/docs/viewport-toggle";
import { getPreview } from "@/components/previews";
import { CustomizeProvider } from "@/lib/customize";
import type { SourceView } from "./types";

export function DefaultTabs({
  category,
  slug,
  usage,
  bundle,
  original,
  exportName,
  prompt,
  path,
}: SourceView & {
  category: string;
  slug: string;
  original?: boolean;
  exportName?: string;
  prompt?: string;
  path?: string;
}) {
  const t = useTranslations("Docs.component");
  const Preview = getPreview(category, slug);
  const framed = ["templates", "hero-sections", "sections", "app-kits"].includes(category);
  const preview = Preview ? framed ? <ViewportToggle><Preview /></ViewportToggle> : <Preview /> : null;
  const body = (
    <section id="preview" className="mt-12 scroll-mt-24">
      <h2 className="sr-only">{t("preview")}</h2>
      <PreviewCard
        stageId="preview-stage"
        minHeight="min-h-[360px]"
        preview={preview}
        usage={usage}
        bundle={bundle}
      />
      {original && exportName && prompt && path ? (
        <CustomizePanel path={path} exportName={exportName} prompt={prompt} />
      ) : null}
    </section>
  );
  return original ? <CustomizeProvider>{body}</CustomizeProvider> : body;
}
