"use client";

import { useTranslations } from "use-intl";
import { ProSalePrice } from "@/components/app/docs/pro-sale-price";
import { ProCta } from "@/components/app/pro-cta";
import { formatUsd, sale, saleProUrl, useSaleLive } from "@/components/app/sale";

/** Web + Mobile lifetime on pro.kompz.pages.dev. */
export const PRO_BUNDLE_PRICE_USD = 249;

const PRO_URL =
  "/components";

export function ProCard() {
  const t = useTranslations("Docs.proCard");
  const tSale = useTranslations("Docs.proSale");
  const onSale = useSaleLive();

  return (
    <section
      aria-labelledby="kompz-pro-card-title"
      className="rounded-2xl border border-border bg-background p-2"
    >
      <div className="flex h-14 items-center justify-center rounded-lg bg-linear-to-br from-accent/30 via-accent/10 to-card">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            Kompz
          </span>
          <span className="rounded-full border border-accent/40 bg-background/60 px-2 py-0.5 text-xs font-medium text-foreground">
            Pro
          </span>
        </div>
      </div>
      <div className="px-1.5 pt-2.5 pb-2.5">
        <h2
          id="kompz-pro-card-title"
          className="text-sm font-medium leading-tight text-foreground"
        >
          {onSale ? tSale("heading", { percent: sale.percent }) : t("heading")}
        </h2>
        <p className="mt-1 text-xs leading-4.5 text-muted-foreground">
          {t("summary")}
        </p>
        {onSale ? (
          <ProSalePrice dollars={PRO_BUNDLE_PRICE_USD} />
        ) : (
          <p className="mt-2 text-xs leading-5 font-medium text-foreground">
            {t("price", { price: formatUsd(PRO_BUNDLE_PRICE_USD) })}
          </p>
        )}
      </div>
      <ProCta
        href={onSale ? saleProUrl("component_sidebar") : PRO_URL}
        target="_blank"
        rel="noreferrer noopener"
        className="min-h-9 w-full text-xs"
      >
        {t("explore")}
      </ProCta>
    </section>
  );
}
