"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "use-intl";
import { useState } from "react";
import { HeaderNav } from "@/components/app/chrome/header-nav";
import { MobileNav } from "@/components/app/chrome/mobile-nav";
import { SiteSearch } from "@/components/app/chrome/site-search";
import { SoundToggle } from "@/components/app/chrome/sound-toggle";
import { ThemeToggle } from "@/components/app/chrome/theme-toggle";
import { InstagramIcon } from "@/components/app/icons";
import { PressLink } from "@/components/app/press-link";
import { Link, usePathname } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("Chrome.header");
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 8);
  });

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-border bg-background/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="relative flex h-14 w-full items-center justify-between gap-4 px-4 md:px-6 xl:px-8">
        <div className="flex items-center gap-4">
          <MobileNav />
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
          >
            <img
              src="/kompz-mark.svg"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 rounded-lg"
            />
            <span>Kompz</span>
          </Link>
          <HeaderNav pathname={pathname} />
        </div>

        <nav className="flex items-center gap-2">
          <SiteSearch className="w-9 shrink-0 justify-center px-0 lg:w-48 lg:justify-start lg:pr-[5px] lg:pl-3 xl:w-60 [&>span]:hidden lg:[&>span]:block [&>kbd]:hidden lg:[&>kbd]:inline-flex" />
          <SoundToggle />
          <ThemeToggle />
          <PressLink
            href="https://instagram.com/mazhar_ansari34"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram — @mazhar_ansari34"
            title="Instagram"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card/20 text-foreground transition-colors hover:border-(--color-border-strong)"
          >
            <InstagramIcon aria-hidden="true" className="h-4 w-4" />
          </PressLink>
        </nav>
      </div>
    </header>
  );
}
