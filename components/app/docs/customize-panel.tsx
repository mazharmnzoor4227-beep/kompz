"use client";

import { useTranslations } from "use-intl";
import { CopyButton } from "@/components/app/docs/copy-button";
import { type CustomizeValues, useCustomizeControls } from "@/lib/customize";

function customizedUsage(path: string, exportName: string, values: CustomizeValues) {
  return `import { ${exportName} } from "@/${path}";

export function Demo() {
  return (
    <${exportName}
      color="${values.color}"
      size={${values.size}}
      radius={${values.radius}}
      speed={${values.speed}}
      density={${values.density}}
      theme="${values.theme}"
      text="${values.text.replace(/"/g, '\\"')}"
    />
  );
}
`;
}

export function CustomizePanel({
  path,
  exportName,
  prompt,
}: {
  path: string;
  exportName: string;
  prompt: string;
}) {
  const t = useTranslations("Docs.component");
  const controls = useCustomizeControls();
  if (!controls) return null;
  const { values, setValues } = controls;
  const usage = customizedUsage(path, exportName, values);
  const livePrompt = `${prompt} Colour ${values.color}, size ${values.size}, radius ${values.radius}px, density ${values.density}, speed ${values.speed}, theme ${values.theme}, text "${values.text}".`;

  return (
    <section className="mt-6 rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-foreground">{t("customize")}</h2>
        <div className="flex gap-2">
          <CopyButton text={usage} />
          <CopyButton text={livePrompt} />
        </div>
      </div>
      <div className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeColor")}
          <input
            type="color"
            value={values.color}
            onChange={(event) => setValues({ ...values, color: event.target.value })}
            className="h-9 w-full cursor-pointer rounded-lg border border-border bg-background"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeSize")}
          <input
            type="range"
            min={0.8}
            max={1.4}
            step={0.05}
            value={values.size}
            onChange={(event) => setValues({ ...values, size: Number(event.target.value) })}
            className="w-full min-w-0"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeRadius")}
          <input
            type="range"
            min={8}
            max={28}
            step={1}
            value={values.radius}
            onChange={(event) => setValues({ ...values, radius: Number(event.target.value) })}
            className="w-full min-w-0"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeSpeed")}
          <input
            type="range"
            min={0.6}
            max={1.6}
            step={0.05}
            value={values.speed}
            onChange={(event) => setValues({ ...values, speed: Number(event.target.value) })}
            className="w-full min-w-0"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeDensity")}
          <input
            type="range"
            min={0.8}
            max={1.4}
            step={0.05}
            value={values.density}
            onChange={(event) => setValues({ ...values, density: Number(event.target.value) })}
            className="w-full min-w-0"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeTheme")}
          <select
            value={values.theme}
            onChange={(event) => setValues({ ...values, theme: event.target.value as "light" | "dark" | "system" })}
            className="h-9 w-full rounded-lg border border-border bg-background px-2 text-sm text-foreground"
          >
            <option value="system">Match site</option>
            <option value="light">{t("customizeLight")}</option>
            <option value="dark">{t("customizeDark")}</option>
          </select>
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          {t("customizeText")}
          <input
            type="text"
            value={values.text}
            onChange={(event) => setValues({ ...values, text: event.target.value })}
            className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-sm text-foreground"
          />
        </label>
      </div>
    </section>
  );
}
