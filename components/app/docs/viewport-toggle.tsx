"use client";

import { type ReactNode, useState } from "react";
import { useTranslations } from "use-intl";

/** Phone and desktop frames for template, hero, section and app kit previews. */
export function ViewportToggle({ children }: { children: ReactNode }) {
  const t = useTranslations("Docs.component");
  const [phone, setPhone] = useState(false);
  return (
    <div className="w-full">
      <div className="mb-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setPhone(false)}
          className="rounded-full border border-border px-3 py-1 text-xs text-foreground"
          aria-pressed={!phone}
        >
          {t("desktopView")}
        </button>
        <button
          type="button"
          onClick={() => setPhone(true)}
          className="rounded-full border border-border px-3 py-1 text-xs text-foreground"
          aria-pressed={phone}
        >
          {t("phoneView")}
        </button>
      </div>
      <div className={phone ? "mx-auto w-[390px] max-w-full overflow-auto rounded-[28px] border border-border bg-background" : "w-full"}>
        <div className={phone ? "max-h-[720px] overflow-auto" : undefined}>{children}</div>
      </div>
    </div>
  );
}
