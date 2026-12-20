import { createFileRoute } from "@tanstack/react-router";
import { KompHeroAurora } from "@/components/motion/komp-hero-aurora";
import { KompHeroStats } from "@/components/motion/komp-hero-stats";
import { StorePage } from "../-pages/store-page";

export const Route = createFileRoute("/_site/hero-sections")({
  component: HeroSectionsPage,
});

function HeroSectionsPage() {
  return (
    <div>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-28 md:grid-cols-2">
        <KompHeroAurora text="Kompz" />
        <KompHeroStats text="Kompz" />
      </div>
      <StorePage kind="Hero Sections" />
    </div>
  );
}
