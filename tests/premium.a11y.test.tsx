import { afterEach, describe, expect, test } from "bun:test";
import { act, cleanup, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import type { ReactElement } from "react";
import { DetentSheet } from "@/components/app-kits/detent-sheet";
import { MorphAudioPlayer } from "@/components/app-kits/morph-audio-player";
import { SpringControlSuite } from "@/components/app-kits/spring-control-suite";
import { GlassCommandPalette } from "@/components/blocks/glass-command-palette";
import { MagnificationDock } from "@/components/blocks/magnification-dock";
import { PhysicsCardDeck } from "@/components/blocks/physics-card-deck";
import { EditorialSplitHero } from "@/components/heroes/editorial-split-hero";
import { HolographicFoilCard } from "@/components/motion/holographic-foil-card";
import { IslandNavbar } from "@/components/sections/island-navbar";
import { MilestoneTimeline } from "@/components/sections/milestone-timeline";
import { OdometerPricing } from "@/components/sections/odometer-pricing";
import { SpotlightBento } from "@/components/sections/spotlight-bento";

afterEach(() => {
  cleanup();
});

const cases: Array<[name: string, render: () => ReactElement]> = [
  ["IslandNavbar", () => <IslandNavbar />],
  ["EditorialSplitHero", () => <EditorialSplitHero />],
  ["SpotlightBento", () => <SpotlightBento />],
  ["PhysicsCardDeck", () => <PhysicsCardDeck />],
  ["OdometerPricing", () => <OdometerPricing />],
  ["MagnificationDock", () => <MagnificationDock />],
  ["GlassCommandPalette", () => <GlassCommandPalette />],
  ["MilestoneTimeline", () => <MilestoneTimeline />],
  ["HolographicFoilCard", () => <HolographicFoilCard />],
  ["DetentSheet", () => <DetentSheet />],
  ["MorphAudioPlayer", () => <MorphAudioPlayer />],
  ["SpringControlSuite", () => <SpringControlSuite />],
];

describe("premium originals accessibility", () => {
  for (const [name, renderCase] of cases) {
    test(`${name} has no axe violations`, async () => {
      render(<main>{renderCase()}</main>);
      let results: Awaited<ReturnType<typeof axe>> | undefined;
      await act(async () => {
        results = await axe(document.body);
      });
      if (!results) throw new Error("Accessibility audit did not complete");
      expect(results.violations).toEqual([]);
    });
  }

  test("GlassCommandPalette open dialog has no axe violations", async () => {
    render(
      <main>
        <GlassCommandPalette />
      </main>,
    );
    await act(async () => {
      screen.getByRole("button", { name: /search/i }).click();
    });
    expect(screen.getByRole("dialog")).toBeTruthy();
    let results: Awaited<ReturnType<typeof axe>> | undefined;
    await act(async () => {
      results = await axe(document.body);
    });
    if (!results) throw new Error("Accessibility audit did not complete");
    expect(results.violations).toEqual([]);
  });
});
