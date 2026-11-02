import type { DesignMovementPayload } from "~/types/schema";

// @ts-ignore
export const moesNailsMovement: DesignMovementPayload = {
  // ===========================================================================
  // 00. ROOT CATALOG IDENTITY & ROUTING
  // ===========================================================================
  meta: {
    id: "warm-organic-moes-nails",
    title: "Warm Organic Minimalism",
    styleName: "Warm Organic Minimalism",
    date: "2026-11",
    category: "Minimalism",
    description:
      "A serene, tactile cosmetic system combining warm linen neutrals, pill-radius framing, and gentle editorial serifs, designed for a private home-studio salon.",
    liveUrl: "/styles/moes-nails",
    tags: [
      "Warm Minimalism",
      "Organic",
      "Cosmetic Neutrals",
      "Pill Geometry",
      "Quiet Luxury",
      "J-Beauty",
    ],
  },

  // ===========================================================================
  // 01. PHASE 01: CLIENT INTAKE & BRIEF
  // ===========================================================================
  brief: {
    clientName: "Moe's Nails (モエズネイルズ)",
    industry: "Private Home-Studio Nail Salon & Hand Care Sanctuary",
    location: "Hakusan City, Ishikawa Prefecture",
    targetAudience:
      "Local women in Hakusan and Kanazawa looking for a quiet, relaxing 1-on-1 space to get clean, natural Japanese gel nails and hand care without the noise of a crowded commercial salon.",
    aestheticGoal:
      "A warm organic minimal look inspired by the studio's actual room: natural cedar wood walls, soft daylight from a large window, clean white accents, indoor plants, and calm earthy tones.",
    brandTone: ["Serene", "Tactile", "Trustworthy", "Warm"],
    providedAssets: [
      "Starting completely from zero with no prior identity or assets",
      "Draft service list covering basic care, single colors, nuance art, and removal",
      "Formal nailist certification credentials and hygiene standards",
    ],
    coreChallenge:
      "Taking the hesitation out of visiting a home-based studio for the first time by showing verified credentials, clear flat-rate pricing, dedicated parking, and an easy way to book directly through LINE.",
    deliverables: [
      "Mobile-friendly single-page landing site introducing the studio and Moe's background",
      "Transparent service and pricing menu with clear appointment durations",
      "First-time visitor guide explaining arrival, private studio entry, and dedicated parking",
      "Interactive availability overview outlining weekend and weekday evening slots",
      "Curated visual gallery highlighting natural nuance gel sets and clean cuticle care",
    ],
  },
};
