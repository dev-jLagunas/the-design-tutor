import type { DesignMovementPayload } from "~/types/schema";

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

  // ===========================================================================
  // 02. LIVE COMMERCIAL SITE (JAPANESE)
  // ===========================================================================
  live: {
    navbar: {
      brandName: "Nails by Moe",
      subBrandName: "白山市、石川県",
      logoImage: null,
      statusBadge: "土日祝 & 平日夜 (18:00〜) 営業中",
      menuLabel: "メニュー",
      links: [
        { label: "施術メニュー", href: "#section-services", indexNumber: "01" },
        {
          label: "初めての方へ",
          href: "#section-guide",
          indexNumber: "02",
        },
        { label: "アトリエと想い", href: "#section-about", indexNumber: "03" },
        { label: "デザイン帖", href: "#section-gallery", indexNumber: "04" },
        { label: "ご予約", href: "#section-booking", indexNumber: "05" },
      ],
      primaryAction: {
        label: "LINEで予約する",
        href: "#section-booking",
        variant: "primary",
      },
    },
    // =========================================================================
    // 02. LIVE COMMERCIAL SITE (JAPANESE) -> HERO
    // =========================================================================
    hero: {
      id: "hero",
      sectionNumber: "00",
      eyebrow: "PRIVATE NAIL ATELIER // HAKUSAN",
      title: "自然光が心地いい、",
      titleItalic: "私だけの手元時間。",
      subtitle:
        "白山市の閑静な住宅街にある、完全予約制のプライベートネイルサロン。",
      description:
        "慌ただしい日常を離れ、やわらかな光と木のぬくもりに包まれる1対1のプライベート時間。手肌になじむ透明感のあるニュアンスアートと、自爪を健やかに育てる丁寧なケアをお届けします。",
      badge: "土日祝 & 平日夜 OPEN",
      status: "RESERVATION ONLY",
      heroImage: {
        src: "/images/design02/design02-hero-img.jpg",
        alt: "ナチュラルなニュアンスネイルが映える手元",
        caption: "自然光が差し込むアトリエでの施術例",
      },
      primaryAction: {
        label: "LINEで予約・空き状況を見る",
        href: "#section-booking",
      },
      secondaryAction: {
        label: "施術メニューと料金",
        href: "#section-services",
      },
      // 3 Fast Metric Tidbits (Ideal for floating / pinned data points)
      metrics: [
        {
          value: "1対1",
          label: "完全個室制",
          caption: "周りを気にせず過ごせるプライベート空間",
        },
        {
          value: "敷地内",
          label: "専用駐車場",
          caption: "お車でお越しの際も安心の専用スペース完備",
        },
        {
          value: "JNEC",
          label: "1級資格保持",
          caption: "衛生管理と爪への負担を抑えた丁寧なケア",
        },
      ],
      // 4 Ambient Floating Tags / Tidbits
      tags: [
        "自爪を削らないパラジェル",
        "透け感ニュアンスアート",
        "松任駅より車で2分",
        "静かなプライベート住宅街",
      ],
    },

    section01: {
      id: "section-services",
      sectionNumber: "01",
      eyebrow: "MENU & PRICE",
      title: "明朗な定額メニュー",
      subtitle:
        "すべてのメニューに丁寧な甘皮ケアと保湿トリートメントを含みます。",
    },

    section02: {
      id: "section-guide",
      sectionNumber: "02",
      eyebrow: "FIRST VISIT GUIDE",
      title: "初めてお越しいただく方へ",
      subtitle:
        "専用駐車場完備。プライベートな空間で安心してお過ごしいただけます。",
    },

    section03: {
      id: "section-about",
      sectionNumber: "03",
      eyebrow: "ATELIER & PHILOSOPHY",
      title: "爪をいたわり、日々に寄り添う",
      subtitle:
        "JNECネイリスト検定保持。丁寧なカウンセリングと衛生管理を徹底しています。",
    },

    section04: {
      id: "section-gallery",
      sectionNumber: "04",
      eyebrow: "DESIGN ARCHIVE",
      title: "手肌に馴染むニュアンスネイル",
      subtitle: "日常にすっと溶け込む、飾らない美しさを提案します。",
    },

    section05: {
      id: "section-booking",
      sectionNumber: "05",
      eyebrow: "RESERVATION & SCHEDULE",
      title: "空き状況のご確認・ご予約",
      subtitle:
        "土日祝と平日夜（18:00〜）を中心に営業。公式LINEよりお気軽にお問い合わせください。",
    },

    footer: {
      colophonText: "Moe's Nails — Private Nail Atelier in Hakusan, Ishikawa",
      copyright: "© 2026 Moe's Nails. All Rights Reserved.",
      backToTopLabel: "ページの先頭へ戻る ↑",
      socialLinks: [
        { label: "Instagram", href: "https://instagram.com" },
        { label: "LINE Official", href: "#section-booking" },
      ],
    },
  },

  // ===========================================================================
  // 03. EDUCATIONAL CURRICULUM (ENGLISH)
  // ===========================================================================
  educational: {
    navbar: {
      brandName: "WARM MINIMALISM",
      subBrandName: "TACTILE J-BEAUTY SPEC // DESIGN 02",
      logoImage: null,
      statusBadge: "CALM 1-ON-1 SYSTEM",
      menuLabel: "CURRICULUM",
      links: [
        {
          label: "FLAT-RATE MENU",
          href: "#section-services",
          indexNumber: "01",
        },
        {
          label: "PARKING & ACCESS",
          href: "#section-guide",
          indexNumber: "02",
        },
        { label: "THE ATELIER", href: "#section-about", indexNumber: "03" },
        {
          label: "NUANCE GALLERY",
          href: "#section-gallery",
          indexNumber: "04",
        },
        { label: "LINE CALENDAR", href: "#section-booking", indexNumber: "05" },
      ],
      primaryAction: {
        label: "INSPECT BOOKING",
        href: "#section-booking",
        variant: "primary",
      },
    },

    // =========================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> HERO
    // =========================================================================
    hero: {
      id: "hero",
      sectionNumber: "00",
      eyebrow: "DESIGN SPEC // WARM ORGANIC MINIMALISM",
      title: "TACTILE SERENITY,",
      titleItalic: "INTENTIONAL SPACE.",
      subtitle:
        "Deconstructing warm minimalism: natural linen tones, pill-radius containers, and calm editorial serifs.",
      description:
        "Warm Organic Minimalism abandons sterile tech neutrals in favor of earthy linen, diffuse daylight, and domestic intimacy. It prioritizes emotional safety and psychological trust for 1-on-1 artisan services without relying on cold corporate conventions.",
      badge: "SYSTEM SPEC 02 // J-BEAUTY",
      status: "CALM 1-ON-1 ATELIER",
      heroImage: {
        src: "/images/design02/design02-hero-img.jpg",
        alt: "Tactile editorial close-up of natural nuance manicured hands",
        caption: "Natural daylight macro capture under linen background",
      },
      primaryAction: {
        label: "DECONSTRUCT THE SYSTEM",
        href: "#section-services",
      },
      secondaryAction: {
        label: "INSPECT CSS TOKENS",
        href: "#section-guide",
      },
      // 3 Fast Metric Tidbits
      metrics: [
        {
          value: "1.45 : 1",
          label: "Editorial Leading",
          caption: "Relaxed Mincho line height for calm optical pacing",
        },
        {
          value: "#FBF8F4",
          label: "Warm Canvas",
          caption: "Linen baseline replacing stark digital white (#FFF)",
        },
        {
          value: "9999px",
          label: "Pill Geometry",
          caption: "Tactile friendly radii across interactive touch targets",
        },
      ],
      // 4 Ambient Floating Tags / Tidbits
      tags: [
        "Zero Harsh Dividers",
        "Diffuse Daylight Macro",
        "Warm Espresso Type",
        "Shippori Mincho Editorial",
      ],
    },

    section01: {
      id: "section-services",
      sectionNumber: "01",
      eyebrow: "01 // SYSTEM ANATOMY",
      title: "All-Inclusive Flat Architecture",
      subtitle:
        "Eliminating cognitive friction and surprise pricing through transparent card containers.",
    },

    section02: {
      id: "section-guide",
      sectionNumber: "02",
      eyebrow: "02 // AUTOMOTIVE LOGISTICS",
      title: "First-Time Arrival Protocol",
      subtitle:
        "Removing residential visit anxiety through explicit parking confirmation and entry steps.",
    },

    section03: {
      id: "section-about",
      sectionNumber: "03",
      eyebrow: "03 // CREDENTIALS & TRUST",
      title: "The Solo Artisan Atelier",
      subtitle:
        "Balancing personal approachability with rigorous professional licensing and hygiene badges.",
    },

    section04: {
      id: "section-gallery",
      sectionNumber: "04",
      eyebrow: "04 // OPTICAL CRAFT",
      title: "Natural Light Nuance Reel",
      subtitle:
        "Macro photography under diffuse daylight without artificial studio wash or aggressive flash.",
    },

    section05: {
      id: "section-booking",
      sectionNumber: "05",
      eyebrow: "05 // LOW-FRICTION CONVERSION",
      title: "Zero-Friction LINE Integration",
      subtitle:
        "Replacing cumbersome multi-step booking forms with an 80%+ adoption messaging funnel.",
    },

    footer: {
      colophonText: "The Design Tutor // Movement Specification 02",
      copyright: "© 2026 The Design Tutor. Academic Architecture Teardown.",
      backToTopLabel: "Back to top ↑",
      socialLinks: [
        { label: "Design System Specs", href: "#hero" },
        { label: "Token Variables", href: "#section-guide" },
      ],
    },
  },

  // ===========================================================================
  // 04. CASE STUDY TEARDOWN & COMMERCIAL RATIONALE
  // ===========================================================================
  caseStudy: {
    angle:
      "A friendly, home-based nail salon in Hakusan designed with warm linen neutrals, pill-radius framing, and cheerful color accents, avoiding sterile tech minimalism and intimidating high-luxury tropes.",
    decisions: [
      {
        area: "Navbar Layout & Badges",
        choice:
          "Kept live studio status ('土日祝 & 平日夜 営業中') and dedicated parking visibility front and center in the navigation header.",
        rationale:
          "Solves the two primary hesitations of local automotive visitors immediately: when the studio is open and where to park.",
      },
      {
        area: "Direct LINE Primary CTA",
        choice:
          "Integrated LINE directly into the global header instead of an external calendar or multi-step checkout form.",
        rationale:
          "Leverages the universal Japanese messaging standard, allowing direct 1-on-1 photo sharing for custom nail references.",
      },
    ],
    scrapped: [
      "Scrapped dark-mode options early; dark themes felt clinical or nocturnal rather than inviting and sunlit.",
      "Scrapped autoplay ambient audio to maintain quiet, low-friction mobile browsing during transit.",
    ],
    takeaway:
      "Warm organic minimalism relies on subtle contrast, natural daylight tones, and transparent pricing to turn private residential spaces into trusted sanctuaries.",
    hypothesis: {
      primaryGoal:
        "Eliminate first-time booking anxiety and turn local mobile visits into direct LINE consultation inquiries.",
      signals: [
        {
          vector: "Arrival Certainty",
          expectedOutcome:
            "Dedicated parking badges and arrival steps reduce hesitation for drivers in Hakusan and Kanazawa.",
        },
        {
          vector: "Zero Pricing Confusion",
          expectedOutcome:
            "Flat-rate cards including care and removal prevent surprise upcharges and cart abandonment.",
        },
      ],
    },
  },
};
