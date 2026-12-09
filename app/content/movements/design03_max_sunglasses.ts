// app/content/movements/design03_max_sunglasses.ts

import type { DesignMovementPayload } from "~/types/schema";

export const sunpunchMovement: DesignMovementPayload = {
  // ===========================================================================
  // 00. ROOT CATALOG IDENTITY & ROUTING
  // ===========================================================================
  id: "pop-maximalism-sunpunch",
  slug: "sunpunch-eyewear",

  meta: {
    id: "pop-maximalism-sunpunch",
    title: "Pop Maximalism SUNPUNCH",
    styleName: "Pop Maximalism",
    date: "2026-11",
    category: "Maximalism",
    description:
      "An electric, high-voltage e-commerce experience driven by acid citrus tones, chunky oversized type, and unapologetic layout density for a direct-to-consumer California eyewear label.",
    liveUrl: "/styles/sunpunch-eyewear",
    tags: [
      "Pop Maximalism",
      "Streetwear",
      "Acid Palette",
      "High Density",
      "Kinetic Layout",
      "California",
    ],
  },

  // ===========================================================================
  // 01. PHASE 01: CLIENT INTAKE & BRIEF
  // ===========================================================================
  brief: {
    clientName: "SUNPUNCH Eyewear",
    industry: "Direct-to-Consumer Statement Eyewear",
    location: "Venice, California",
    targetAudience:
      "Style-forward creatives and street-fashion enthusiasts looking for bold, runway-grade statement sunglasses that bring fun back to getting dressed without taking life too seriously.",
    aestheticGoal:
      "Pop Maximalism: electric citrus palettes, chunky oversized typography, high-contrast product staging, kinetic stickers, and unapologetic layout density.",
    brandTone: ["Electric", "Playful", "Confident", "Sharp"],
    providedAssets: [
      "Debut 6-piece frame lineup with exact dimensions and pricing ($60 to $85)",
      "High-resolution studio flat-lay photos and street-level editorial shots",
      "Optical lens certifications confirming full UV400 protection and custom acetates",
    ],
    coreChallenge:
      "Proving that bold, expressive shapes are genuine high-grade optical wear with full sun protection rather than cheap novelty party glasses.",
    deliverables: [
      "Mobile-first Pop Maximalist single-page store with bold kinetic pacing",
      "Interactive 6-frame catalog showcase with real-time specs and direct bag actions",
      "Durability and optics teardown detailing shatterproof UV400 lenses and custom hinges",
      "Community UGC submission showcase simulating user photo tagging and street style",
      "International shipping calculator and low-friction mobile checkout drawer",
    ],
  },

  // ===========================================================================
  // 02. LIVE COMMERCIAL SITE
  // ===========================================================================
  live: {
    navbar: {
      brandName: "SUNPUNCH",
      subBrandName: "Venice, CA // Worldwide",
      logoImage: null,
      statusBadge: "LIMITED DROP 01 LIVE",
      menuLabel: "MENU",
      links: [
        { label: "COLLECTION", href: "#collection", indexNumber: "01" },
        { label: "SPECS & LAB", href: "#specs", indexNumber: "02" },
        { label: "IN THE WILD", href: "#community", indexNumber: "03" },
        { label: "WHY SUNPUNCH", href: "#about", indexNumber: "04" },
        { label: "BAG / CHECKOUT", href: "#checkout", indexNumber: "05" },
      ],
      primaryAction: {
        label: "GRAB A PAIR",
        href: "#collection",
        variant: "primary",
      },
    },
    hero: {
      id: "hero",
      sectionNumber: "00",
      eyebrow: "DROP 01 // VENICE BEACH, CA",
      title: "SERIOUS OPTICS.",
      titleItalic: "ZERO SERIOUS ATTITUDE.",
      subtitle:
        "Runway-grade statement sunglasses engineered with shatterproof UV400 lenses, custom Italian acetate, and zero luxury markup.",
      description:
        "Sunglasses have one job: shield your eyes. Everything else is pure fun. Six sculptural frames built like optical tanks at honest flat pricing ($60 to $85)—shipped worldwide straight from Venice Beach.",
      badge: "06 DEBUT FRAMES",
      status: "UV400 LAB CERTIFIED",
      primaryAction: {
        label: "SHOP THE 6 FRAMES",
        href: "#collection",
      },
      secondaryAction: {
        label: "INSPECT LAB SPECS",
        href: "#specs",
      },
      metrics: [
        {
          value: "100%",
          label: "UV400 SHIELD",
          caption: "Full UVA/UVB optical block",
        },
        {
          value: "$60–$85",
          label: "FLAT PRICING",
          caption: "No $300 designer tax",
        },
        {
          value: "5-BARREL",
          label: "STEEL HINGES",
          caption: "German optical core-wire",
        },
      ],
      tags: [
        "SHATTERPROOF POLYCARBONATE",
        "ITALIAN CELLULOSE ACETATE",
        "ANTI-GLARE COATING",
        "FAST $5 US SHIPPING",
        "30-DAY FREE SWAPS",
      ],
    },
    section01: {
      id: "collection",
      sectionNumber: "01",
      label: "The Debut 6",
      eyebrow: "LIMITED RUN",
      title: "The Core Lineup",
      titleItalic: "6 Custom Shapes",
      subtitle: "Custom acetate, zero-distortion lenses, flat pricing.",
      description: "",
      badge: "DROP 01",
      body: "",
      primaryAction: {
        label: "ADD TO BAG",
        href: "#checkout",
      },
      items: [],
    },
    section02: {
      id: "specs",
      sectionNumber: "02",
      label: "Optics & Durability",
      eyebrow: "NOT NOVELTY",
      title: "Built Like Tanks,",
      titleItalic: "Shaped Like Art.",
      subtitle: "Runway silhouettes backed by real optical laboratory specs.",
      description: "",
      badge: "UV400 CERTIFIED",
      body: "",
      primaryAction: {
        label: "VIEW TESTING DATA",
        href: "#specs",
      },
      items: [],
    },
    section03: {
      id: "community",
      sectionNumber: "03",
      label: "In The Wild",
      eyebrow: "COMMUNITY BOARD",
      title: "Tagged on the Street",
      titleItalic: "#SUNPUNCHED",
      subtitle: "Real people, real sun, Venice and beyond.",
      description: "",
      badge: "UGC FEED",
      body: "",
      primaryAction: {
        label: "SUBMIT YOUR LOOK",
        href: "#community",
      },
      items: [],
    },
    section04: {
      id: "about",
      sectionNumber: "04",
      label: "Brand Rationale",
      eyebrow: "ANTI-BORING",
      title: "Why Most Sunglasses",
      titleItalic: "Suck Right Now.",
      subtitle:
        "The middle ground between $10 gas-station plastic and $300 luxury tax.",
      description: "",
      badge: "OUR MANIFESTO",
      body: "",
      primaryAction: {
        label: "READ STORY",
        href: "#about",
      },
      items: [],
    },
    section05: {
      id: "checkout",
      sectionNumber: "05",
      label: "Express Shipping & Bag",
      eyebrow: "FAST CHECKOUT",
      title: "Grab Your Pair.",
      titleItalic: "Ships Tomorrow.",
      subtitle:
        "Flat $5 domestic shipping, global express, 30-day hassle-free returns.",
      description: "",
      badge: "WORLDWIDE DELIVERY",
      body: "",
      primaryAction: {
        label: "PROCEED TO BAG",
        href: "#checkout",
      },
      items: [],
    },
    footer: {
      id: "footer",
      brand: {
        title: "SUNPUNCH EYEWEAR",
        subtitle: "Venice, CA // Pop Maximalist Optical Lab",
        tagline: "Serious optics. Zero serious attitude.",
      },
      navigation: [
        { label: "Collection", href: "#collection" },
        { label: "Lab Specs", href: "#specs" },
        { label: "Community", href: "#community" },
        { label: "Manifesto", href: "#about" },
        { label: "Checkout", href: "#checkout" },
      ],
      actions: {
        primary: {
          label: "Shop Drop 01",
          href: "#collection",
        },
        backToTop: {
          label: "Back to Top",
          href: "#hero",
        },
      },
      copyright: "© 2026 SUNPUNCH Eyewear. All rights reserved.",
    },
  },

  // ===========================================================================
  // 03. EDUCATIONAL CURRICULUM
  // ===========================================================================
  educational: {
    navbar: {
      brandName: "POP MAXIMALISM",
      subBrandName: "HIGH-DENSITY RETAIL SPEC // DESIGN 03",
      logoImage: null,
      statusBadge: "KINETIC E-COMMERCE",
      menuLabel: "CURRICULUM",
      links: [
        {
          label: "CHARACTERISTICS",
          href: "#characteristics",
          indexNumber: "01",
        },
        { label: "ORIGINS & PRINCIPLES", href: "#origins", indexNumber: "02" },
        {
          label: "CONVERSION STRATEGY",
          href: "#conversion",
          indexNumber: "03",
        },
        { label: "WHEN TO USE", href: "#matrix", indexNumber: "04" },
        { label: "CHEAT SHEET", href: "#tokens", indexNumber: "05" },
      ],
      primaryAction: {
        label: "CHEAT SHEET",
        href: "#tokens",
        variant: "primary",
      },
    },
    hero: {
      id: "hero",
      sectionNumber: "00",
      eyebrow: "STYLE BREAKDOWN // DESIGN 03",
      title: "POP",
      titleItalic: "MAXIMALISM",
      subtitle:
        "High-density e-commerce: bold acid hues, ink-framed sanctuary cards, and expressive merchandising.",
      description:
        "Pop Maximalism rejects quiet beige restraint in favor of loud chromatic confidence, chunky display typography, and tactile sticker-slapped product cards without breaking checkout usability.",
      badge: "STYLE 03 // SPEC",
      status: "HIGH-CONTRAST DTC",
      primaryAction: {
        label: "OPEN CHEAT SHEET",
        href: "#tokens",
      },
      secondaryAction: {
        label: "EXPLORE ORIGINS",
        href: "#origins",
      },
      metrics: [
        {
          value: "2.5PX",
          label: "INK BORDERS",
          caption: "Hard zero-blur offset shadows",
        },
        {
          value: "8-COLOR",
          label: "ACID PALETTE",
          caption: "White cards keep text crisp",
        },
        {
          value: "3-LAYER",
          label: "Z-DEPTH",
          caption: "Canvas, cards, floating cutouts",
        },
      ],
      tags: [
        "INK-FRAMED CARDS",
        "GEOMETRIC CALLOUTS",
        "KINETIC MARQUEES",
        "HIGH CONTRAST",
        "IMPULSE CHECKOUT",
      ],
    },
    section01: {
      id: "characteristics",
      sectionNumber: "01",
      label: "Aesthetic Foundations",
      eyebrow: "CORE CHARACTERISTICS",
      title: "The Core Elements of",
      titleItalic: "Pop Maximalism.",
      subtitle: "Deconstructing controlled chromatic chaos on modern screens.",
      description: "",
      badge: "Design Breakdown",
      body: "",
      primaryAction: {
        label: "View Style Rules",
        href: "#characteristics",
      },
      items: [],
    },
    section02: {
      id: "origins",
      sectionNumber: "02",
      label: "Lineage & Roots",
      eyebrow: "DESIGN HISTORY & INFLUENCES",
      title: "Where Pop Maximalism",
      titleItalic: "Comes From.",
      subtitle:
        "From 1960s Pop Art and MTV bumper spots to post-digital retail.",
      description: "",
      badge: "Historical Roots",
      body: "",
      primaryAction: {
        label: "Explore Roots",
        href: "#origins",
      },
      items: [],
    },
    section03: {
      id: "conversion",
      sectionNumber: "03",
      label: "Conversion & Commercial Strategy",
      eyebrow: "03 // WHY IT CONVERTS",
      title: "High Sensory Density,",
      titleItalic: "Zero Friction.",
      subtitle:
        "How loud storefronts maintain rapid impulse checkout conversion.",
      description: "",
      badge: "E-Commerce Strategy",
      body: "",
      primaryAction: {
        label: "Inspect Tactics",
        href: "#conversion",
      },
      items: [],
    },
    section04: {
      id: "matrix",
      sectionNumber: "04",
      label: "Application Matrix",
      eyebrow: "WHEN TO USE IT",
      title: "Where It Wins,",
      titleItalic: "and where it fails.",
      subtitle:
        "Matching high visual energy to products that actually support it.",
      description: "",
      badge: "8 Practical Scenarios",
      body: "",
      primaryAction: {
        label: "View Matrix",
        href: "#matrix",
      },
      items: [],
    },
    section05: {
      id: "tokens",
      sectionNumber: "05",
      label: "Front-End Cheat Sheet",
      eyebrow: "05 // QUICK CHEAT SHEET",
      title: "Design Tokens &",
      titleItalic: "CSS Setup.",
      subtitle:
        "Acid color tokens, chunky display fonts, and kinetic animation parameters.",
      description: "",
      badge: "Production Cheat Sheet",
      body: "",
      primaryAction: {
        label: "Copy CSS Tokens",
        href: "#tokens",
      },
      items: [],
    },
    footer: {
      id: "footer",
      brand: {
        title: "DESIGN 03",
        subtitle: "Pop Maximalism DTC Design System",
        tagline: "High-density retail architecture for bold consumer brands.",
      },
      navigation: [
        { label: "01 CHARACTERISTICS", href: "#characteristics" },
        { label: "02 ORIGINS & PRINCIPLES", href: "#origins" },
        { label: "03 COMMERCIAL STRATEGY", href: "#conversion" },
        { label: "04 WHEN TO USE", href: "#matrix" },
        { label: "05 CHEAT SHEET", href: "#tokens" },
      ],
      curriculumRecap: [],
      citations: [],
      actions: {
        primary: {
          label: "Inspect Full Design System",
          href: "#tokens",
        },
        backToTop: {
          label: "Return to Top",
          href: "#hero",
        },
      },
      copyright:
        "Built as an open design case study. Feel free to inspect, adapt, and use these ideas.",
    },
  },

  // ===========================================================================
  // 04. CASE STUDY TEARDOWN & COMMERCIAL RATIONALE
  // ===========================================================================
  caseStudy: {
    angle:
      "A debut e-commerce storefront for SUNPUNCH, an independent direct-to-consumer eyewear label in Venice, California. The design leverages Pop Maximalism—acid citrus color palettes, kinetic scale shifts, and high visual density—to command immediate social media attention while maintaining clean impulse purchase pathways across mobile devices.",
    decisions: [],
    scrapped: [],
    takeaway:
      "Maximalism does not mean navigational confusion. High-density visuals, loud color, and heavy typography can coexist with clean, frictionless conversion funnels when primary actions remain strictly anchored.",
    hypothesis: {
      primaryGoal:
        "Establish immediate brand distinction in a crowded eyewear market, proving optical credibility while converting first-time social visitors into direct purchasers.",
      signals: [],
    },
  },
};
