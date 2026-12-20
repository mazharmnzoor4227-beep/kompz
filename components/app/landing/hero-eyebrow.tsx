"use client";

import { BorderBeam } from "border-beam";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "use-intl";
import { GithubIcon } from "@/components/app/icons";

const LIBRARIES = [
  {
    platform: "web",
    label: "React",
  },
  {
    platform: "native",
    label: "React Native",
  },
] as const;

/**
 * Component counts for each library, variants included. Display only:
 * clicking the pill opens nothing.
 */
export function HeroEyebrow({
  count,
  nativeCount,
}: {
  count: number;
  nativeCount: number;
}) {
  const t = useTranslations("Landing.hero");
  const reduceMotion = useReducedMotion();
  const counts = { web: count, native: nativeCount };

  return (
    <BorderBeam
      active={!reduceMotion}
      className="inline-block max-w-full rounded-full"
      colorVariant="colorful"
      duration={3}
      size="md"
      staticColors
      strength={1}
      saturation={1.5}
      theme="auto"
    >
      <div className="inline-flex items-center rounded-full border border-border bg-background p-0.5 text-xs">
        {LIBRARIES.map((library, index) => (
          <div key={library.platform} className="inline-flex items-center">
            {index > 0 ? (
              <span aria-hidden="true" className="mx-0.5 h-3.5 w-px shrink-0 bg-border" />
            ) : null}
            <span className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground">
              <GithubIcon aria-hidden="true" className="size-3.5" />
            </span>
            <span className="-ml-1 inline-flex min-h-7 items-center rounded-full py-1 pr-3 pl-1 text-foreground">
              <span>
                {t.rich("libraryCount", {
                  count: counts[library.platform],
                  library: library.label,
                  num: (chunks) => (
                    <span className="font-medium">{chunks}</span>
                  ),
                  muted: (chunks) => (
                    <span className="text-muted-foreground">{chunks}</span>
                  ),
                  sr: (chunks) => <span className="sr-only">{chunks}</span>,
                })}
              </span>
            </span>
          </div>
        ))}
      </div>
    </BorderBeam>
  );
}
