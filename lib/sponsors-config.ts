/**
 * Public sponsorship settings. Every page is prerendered, so these are build
 * constants rather than runtime env. Leave a value undefined to hide it: a
 * missing address hides its crypto row, and a missing checkout URL makes the
 * plan's button request a link by email instead.
 */
export type SponsorTier = "diamond" | "platinum" | "silver";

export const SPONSOR_CHECKOUT_URLS: Record<SponsorTier, string | undefined> = {
  diamond: undefined,
  platinum: undefined,
  silver: undefined,
};

export const GITHUB_SPONSORS_URL = "https://instagram.com/mazhar_ansari34";

/** Monthly price and slot count per tier, shown on /sponsors and in its Markdown. */
export const SPONSOR_PLANS: Record<SponsorTier, { price: string; slots: number }> = {
  diamond: { price: "$199", slots: 3 },
  platinum: { price: "$99", slots: 2 },
  silver: { price: "$49", slots: 2 },
};

export type DiamondSponsor = {
  name: string;
  /** Key under Pages.sponsors.sponsorTaglines. */
  tagline: "kompz";
  domain: string;
  /** Icon basename in /public/sponsors, with -light and -dark variants. */
  icon: string;
};

export const DIAMOND_SPONSORS: DiamondSponsor[] = [];

export const SPONSOR_EVM_ADDRESS: string | undefined = undefined;
export const SPONSOR_SOL_ADDRESS: string | undefined = undefined;
