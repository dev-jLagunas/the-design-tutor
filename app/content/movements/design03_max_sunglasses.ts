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
      eyebrow: "LIMITED RUN // DROP 01",
      title: "THE CORE LINEUP.",
      titleItalic: "06 CUSTOM SHAPES.",
      subtitle:
        "Hand-milled Italian cellulose acetate, zero-distortion polycarbonate lenses, and flat $60–$85 pricing.",
      description:
        "Every frame in Drop 01 is cut from 8mm cured acetate blocks, fitted with 5-barrel German steel hinges, and verified for 100% UVA/UVB blocking before leaving Venice Beach.",
      badge: "06 SCULPTURAL FRAMES",
      status: "IN STOCK // SHIPS TOMORROW",
      tags: [
        "ALL FRAMES",
        "WIDE FIT",
        "MEDIUM FIT",
        "POLARIZED OPTION",
        "UNDER $75",
      ],
      metrics: [
        {
          value: "8MM",
          label: "CURED ACETATE",
          caption: "Hand-beveled frame thickness",
        },
        {
          value: "CAT. 3",
          label: "SOLAR TINT",
          caption: "High-glare beach & street rated",
        },
        {
          value: "30-DAY",
          label: "FREE SWAPS",
          caption: "Zero-hassle fit guarantee",
        },
      ],
      primaryAction: {
        label: "ADD TO BAG",
        href: "#checkout",
      },
      secondaryAction: {
        label: "COMPARE DIMENSIONS",
        href: "#specs",
      },
      items: [
        {
          id: "frame-01-volt-visor",
          eyebrow: "01 // ARCHITECTURAL SHIELD",
          title: "VOLT VISOR",
          subtitle: "Acid Lime Acetate / Smoke Flash Lens",
          description:
            "Flat-top wraparound shield with chamfered brow bar and zero-peripheral-glare optics built for midday coastal sun.",
          price: 85,
          badge: "BESTSELLER",
          status: "LOW STOCK // 14 LEFT",
          tags: ["WIDE FIT", "POLARIZED OPTION"],
          media: {
            src: "/images/design03/lens1-a.webp",
            alt: "VOLT VISOR acid lime architectural shield sunglasses",
            caption: "54-19-145mm // Wide Fit",
          },
          features: [
            "UV400 Shatterproof Polycarbonate",
            "8mm Mazzucchelli Acetate",
            "5-Barrel Steel Hinge",
          ],
          metadata: {
            sku: "SP-01-VLT",
            dimensions: "54-19-145mm",
            fit: "Wide",
            lensCategory: "Cat. 3 Smoke",
            accentBg: "bg-lime",
            weightGrams: 34,
          },
          link: {
            label: "ADD VOLT VISOR — $85",
            href: "#checkout",
          },
        },
        {
          id: "frame-02-tangerine-crush",
          eyebrow: "02 // CHUNKY GEOMETRIC",
          title: "TANGERINE CRUSH",
          subtitle: "Safety Orange / Warm Amber Gradient",
          description:
            "Thick-rimmed octagonal silhouette with sculpted keyhole bridge and high-contrast amber tint that sharpens street-level depth.",
          price: 75,
          badge: "DROP 01 HERO",
          status: "IN STOCK",
          tags: ["MEDIUM FIT", "UNDER $75"],
          media: {
            src: "/images/design03/lens1-b.webp",
            alt: "TANGERINE CRUSH safety orange geometric sunglasses",
            caption: "51-21-142mm // Medium Fit",
          },
          features: [
            "UV400 High-Contrast Amber Lens",
            "Anti-Reflective Back Coating",
            "Reinforced Temple Core-Wire",
          ],
          metadata: {
            sku: "SP-02-TNG",
            dimensions: "51-21-142mm",
            fit: "Medium",
            lensCategory: "Cat. 3 Amber",
            accentBg: "bg-orange",
            weightGrams: 32,
          },
          link: {
            label: "ADD TANGERINE CRUSH — $75",
            href: "#checkout",
          },
        },
        {
          id: "frame-03-cobalt-surge",
          eyebrow: "03 // SCULPTED CAT-EYE",
          title: "COBALT SURGE",
          subtitle: "Electric Cobalt / Midnight Obsidian Lens",
          description:
            "Razor-angled winged cat-eye engineered with balanced nose pads so dramatic upswept geometry stays locked without cheek pinch.",
          price: 80,
          badge: "STAFF PICK",
          status: "IN STOCK",
          tags: ["MEDIUM FIT", "POLARIZED OPTION"],
          media: {
            src: "/images/design03/lens1-c.webp",
            alt: "COBALT SURGE electric blue winged cat-eye sunglasses",
            caption: "52-18-140mm // Medium Fit",
          },
          features: [
            "UV400 Obsidian Polarized Option",
            "Ergonomic Integrated Nose Saddle",
            "Scratch-Resistant Hard Coat",
          ],
          metadata: {
            sku: "SP-03-CBL",
            dimensions: "52-18-140mm",
            fit: "Medium",
            lensCategory: "Cat. 3 Obsidian",
            accentBg: "bg-blue",
            weightGrams: 30,
          },
          link: {
            label: "ADD COBALT SURGE — $80",
            href: "#checkout",
          },
        },
        {
          id: "frame-04-hyper-magenta",
          eyebrow: "04 // OVERSIZED SQUARE",
          title: "HYPER MAGENTA",
          subtitle: "Hot Pink Crystal / Espresso Tint",
          description:
            "Translucent high-gloss magenta frame paired with warm espresso lenses for full-coverage sun defense and zero color distortion.",
          price: 70,
          badge: "LIMITED BATCH",
          status: "IN STOCK",
          tags: ["WIDE FIT", "UNDER $75"],
          media: {
            src: "/images/design03/lens1-d.webp",
            alt: "HYPER MAGENTA hot pink oversized square sunglasses",
            caption: "55-20-145mm // Wide Fit",
          },
          features: [
            "UV400 True-Color Espresso Lens",
            "Translucent Cured Acetate",
            "5-Barrel Steel Hinge",
          ],
          metadata: {
            sku: "SP-04-MGN",
            dimensions: "55-20-145mm",
            fit: "Wide",
            lensCategory: "Cat. 3 Espresso",
            accentBg: "bg-pink",
            weightGrams: 35,
          },
          link: {
            label: "ADD HYPER MAGENTA — $70",
            href: "#checkout",
          },
        },
        {
          id: "frame-05-solar-flare",
          eyebrow: "05 // NARROW 90S OVAL",
          title: "SOLAR FLARE",
          subtitle: "Safety Yellow / Bottle Green Lens",
          description:
            "Low-profile speed oval inspired by late-90s Venice boardwalk skate culture, upgraded with modern optical-grade green G-15 lenses.",
          price: 60,
          badge: "ENTRY ICON",
          status: "IN STOCK",
          tags: ["MEDIUM FIT", "UNDER $75"],
          media: {
            src: "/images/design03/lens2-a.webp",
            alt: "SOLAR FLARE safety yellow 90s oval sunglasses",
            caption: "50-20-140mm // Medium Fit",
          },
          features: [
            "UV400 G-15 Optical Green Lens",
            "Featherweight 27g Daily Build",
            "Hydrophobic Oleophobic Coating",
          ],
          metadata: {
            sku: "SP-05-SLR",
            dimensions: "50-20-140mm",
            fit: "Medium",
            lensCategory: "Cat. 3 G-15 Green",
            accentBg: "bg-yellow",
            weightGrams: 27,
          },
          link: {
            label: "ADD SOLAR FLARE — $60",
            href: "#checkout",
          },
        },
        {
          id: "frame-06-carbon-punch",
          eyebrow: "06 // MONOLITH RECTANGLE",
          title: "CARBON PUNCH",
          subtitle: "Gloss Carbon Ink / Electric Lime Mirror",
          description:
            "Heavy-gauge jet black rectangular monolith contrasted with a high-voltage lime mirror flash coating that blocks 88% of visible glare.",
          price: 85,
          badge: "LAB EDITION",
          status: "IN STOCK",
          tags: ["WIDE FIT", "POLARIZED OPTION"],
          media: {
            src: "/images/design03/lens2-b.webp",
            alt: "CARBON PUNCH jet black rectangle sunglasses with lime mirror lens",
            caption: "53-19-145mm // Wide Fit",
          },
          features: [
            "UV400 Polarized Dielectric Mirror",
            "8mm High-Density Carbon Acetate",
            "German 5-Barrel Riveted Hinge",
          ],
          metadata: {
            sku: "SP-06-CRB",
            dimensions: "53-19-145mm",
            fit: "Wide",
            lensCategory: "Cat. 3 Mirror",
            accentBg: "bg-lime",
            weightGrams: 36,
          },
          link: {
            label: "ADD CARBON PUNCH — $85",
            href: "#checkout",
          },
        },
      ],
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
      eyebrow: "01 // CORE CHARACTERISTICS",
      title: "THE ANATOMY OF",
      titleItalic: "POP MAXIMALISM.",
      subtitle:
        "Six structural rules that keep high-voltage chromatic density legible, tactile, and conversion-ready.",
      description:
        "Unlike chaotic anti-design, commercial Pop Maximalism relies on rigid ink borders, pure white reading sanctuaries, and strict button geometry so shoppers never lose track of price or checkout controls.",
      badge: "06 VISUAL PILLARS",
      status: "SYSTEM ARCHITECTURE",
      tags: [
        "ALL RULES",
        "COLOR & CONTRAST",
        "BORDERS & DEPTH",
        "TYPOGRAPHY",
        "MOTION",
      ],
      metrics: [
        {
          value: "2-FONT",
          label: "STRICT CAP",
          caption: "Syne display + Jakarta body",
        },
        {
          value: "0PX BLUR",
          label: "HARD SHADOWS",
          caption: "3px to 8px solid ink offsets",
        },
        {
          value: "100%",
          label: "PILL CONTROLS",
          caption: "Reserved strictly for clicks",
        },
      ],
      primaryAction: {
        label: "INSPECT CSS TOKENS",
        href: "#tokens",
      },
      secondaryAction: {
        label: "SEE CONVERSION RULES",
        href: "#conversion",
      },
      items: [
        {
          id: "pillar-01-sanctuary-cards",
          eyebrow: "RULE 01 // READING SANCTUARY",
          title: "WHITE CARD ISOLATION",
          subtitle: "Pure #FFFFFF Surfaces Over Acid Canvases",
          description:
            "Loud acid lime, cobalt, and hot pink belong on backgrounds and accent badges—never behind dense product specs. Pure white cards guarantee effortless WCAG legibility.",
          badge: "LEGIBILITY",
          status: "MANDATORY",
          tags: ["COLOR & CONTRAST"],
          features: [
            "Crisp #0E0E11 carbon ink on #FFFFFF",
            "Prevents chromatic vibration on small text",
            "Supports global background swatch switching",
          ],
          metadata: {
            token: "--color-surface: #ffffff",
            contrastRatio: "19.3:1",
            accentBg: "bg-lime",
          },
          link: {
            label: "VIEW SURFACE TOKENS",
            href: "#tokens",
          },
        },
        {
          id: "pillar-02-ink-borders",
          eyebrow: "RULE 02 // PRINT-GRADE FRAMING",
          title: "2.5PX INK & HARD SHADOWS",
          subtitle: "Zero-Blur Offset Box Shadows",
          description:
            "Every foreground module is anchored by a 2.5px carbon-ink border and a solid offset shadow (3px to 8px), creating tactile screen-printed sticker depth.",
          badge: "SIGNATURE",
          status: "MANDATORY",
          tags: ["BORDERS & DEPTH"],
          features: [
            "2.5px solid #0E0E11 structural outline",
            "Hard shadow shifts on hover/active press",
            "Separates overlapping bento tiles cleanly",
          ],
          metadata: {
            token: "--shadow-hard: 5px 5px 0px #0e0e11",
            borderWidth: "2.5px",
            accentBg: "bg-yellow",
          },
          link: {
            label: "VIEW BORDER TOKENS",
            href: "#tokens",
          },
        },
        {
          id: "pillar-03-shape-affordance",
          eyebrow: "RULE 03 // GEOMETRIC AFFORDANCE",
          title: "PILLS CLICK, TAGS STAY SHARP",
          subtitle: "Strict Radius Separation",
          description:
            "Full pill radii (9999px) are reserved exclusively for interactive buttons and filters, while static status badges use sharp 4px rectangular corners so users never tap dead labels.",
          badge: "UX CLARITY",
          status: "MANDATORY",
          tags: ["BORDERS & DEPTH"],
          features: [
            "Buttons & filters = 9999px pill radius",
            "Badges & metrics = 4px–6px sharp corners",
            "Eliminates false-affordance tap frustration",
          ],
          metadata: {
            token: "--radius-pill: 9999px",
            badgeRadius: "4px",
            accentBg: "bg-blue",
          },
          link: {
            label: "VIEW RADIUS RULES",
            href: "#tokens",
          },
        },
        {
          id: "pillar-04-chunky-type",
          eyebrow: "RULE 04 // TYPOGRAPHIC TENSION",
          title: "DISPLAY SCALE VS. MICRO MONO",
          subtitle: "Syne Heavy + Plus Jakarta Sans",
          description:
            "Oversized uppercase display headlines collide with tight uppercase eyebrows and technical spec callouts to balance playful pop energy with optical credibility.",
          badge: "2-FONT LIMIT",
          status: "MANDATORY",
          tags: ["TYPOGRAPHY"],
          features: [
            "Syne 800 at 1.04 tight line-height",
            "Plus Jakarta Sans 700/800 for UI controls",
            "Tabular numerals for instant price scanning",
          ],
          metadata: {
            token: "--font-display: 'Syne'",
            bodyFont: "Plus Jakarta Sans",
            accentBg: "bg-pink",
          },
          link: {
            label: "VIEW TYPE SCALE",
            href: "#tokens",
          },
        },
        {
          id: "pillar-05-bento-density",
          eyebrow: "RULE 05 // ASYMMETRIC BENTO",
          title: "STAGGERED GRID CADENCE",
          subtitle: "12-Column Desktop to 2-Column Mobile",
          description:
            "Varying column spans across rows prevents monotonous catalog fatigue while collapsing into tight 2-column horizontal pairs on mobile to minimize vertical scroll.",
          badge: "RESPONSIVE",
          status: "CORE PATTERN",
          tags: ["BORDERS & DEPTH", "COLOR & CONTRAST"],
          features: [
            "Offset row seams accented by die-cut stickers",
            "Fixed-aspect media wells prevent layout shift",
            "Compact 2-up mobile cards keep CTAs reachable",
          ],
          metadata: {
            token: "--container-max: 1600px",
            gridBase: "12-col",
            accentBg: "bg-orange",
          },
          link: {
            label: "VIEW GRID SPEC",
            href: "#conversion",
          },
        },
        {
          id: "pillar-06-kinetic-reels",
          eyebrow: "RULE 06 // TACTILE MOTION",
          title: "STOP-MOTION & SCROLL PEELS",
          subtitle: "Hard-Cut Frames & GSAP Choreography",
          description:
            "Instant hard-cut image sequences mimic analog studio contact sheets, pausing on hover to reveal magnifying loupes while GSAP ScrollTrigger peels sections laterally.",
          badge: "KINETIC",
          status: "SIGNATURE",
          tags: ["MOTION"],
          features: [
            "Zero-fade stop-motion frame intervals",
            "Hover-to-pause with 2.4x optical loupe",
            "GPU-composited lateral section transitions",
          ],
          metadata: {
            token: "gsap + ScrollTrigger",
            frameCadence: "550ms–800ms",
            accentBg: "bg-lime",
          },
          link: {
            label: "VIEW MOTION SPEC",
            href: "#tokens",
          },
        },
      ],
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
