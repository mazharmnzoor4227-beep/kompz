"use client";

import { getPreview } from "@/components/previews";
import type { NativeClip, NativeTheme } from "@/lib/native";

const ALIASES: Record<string, string> = {
  menu: "dropdown-menu",
  "slide-button": "slide-action-button",
  toast: "animated-toast-stack",
  "loading-states": "thinking-loader",
  "agent-activity": "agent-activity-steps",
  "approval-card": "approval-card-review",
  "tool-result": "tool-result-terminal",
  keypad: "otp-input",
};

const CATEGORIES = [
  "motion",
  "agents",
  "blocks",
  "micro-interactions",
  "charts",
  "casino",
  "sounds",
];

/**
 * Mobile preview: the live, touch-usable web preview of the same component
 * inside a phone frame. The old simulator clips are hosted on a dead media
 * domain (404), so the frame used to render empty; the real component now
 * runs inside it and can be touched and used. Falls back to the clip only
 * when no web preview exists for the slug.
 */
export function NativePreview({
  clips,
  title,
  slug,
}: {
  clips: Record<NativeTheme, NativeClip | null>;
  title: string;
  slug?: string;
}) {
  const Preview = slug
    ? CATEGORIES.map((category) => getPreview(category, ALIASES[slug] ?? slug)).find(Boolean)
    : undefined;
  const clip = clips.dark ?? clips.light;

  if (!Preview && !clip) return null;

  return (
    <div>
      <div className="relative flex h-[34rem] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card py-8 sm:h-[40rem] sm:py-10">
        <div className="relative aspect-[1206/2622] h-full overflow-hidden rounded-[1.75rem] border border-border bg-background shadow-sm">
          {Preview ? (
            <div
              aria-label={`${title} live preview`}
              className="absolute inset-0 overflow-auto overscroll-contain"
            >
              {/* Render at a real phone width and scale to the frame, so
                  fixed-width previews fit whole instead of clipping. */}
              <div className="flex min-h-full items-center justify-center p-2">
                <div style={{ width: 360, flexShrink: 0, transform: "scale(0.68)", transformOrigin: "center" }}>
                  <Preview />
                </div>
              </div>
            </div>
          ) : clip ? (
            <video
              src={clip.video}
              poster={clip.poster}
              muted
              loop
              playsInline
              autoPlay
              aria-label={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
