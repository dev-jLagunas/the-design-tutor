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
        { label: "施術メニュー", href: "#services", indexNumber: "01" },
        { label: "初めての方へ", href: "#guide", indexNumber: "02" },
        { label: "アトリエと想い", href: "#about", indexNumber: "03" },
        { label: "デザイン帖", href: "#gallery", indexNumber: "04" },
        { label: "ご予約", href: "#booking", indexNumber: "05" },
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
      eyebrow: "プライベートネイリスト | 白山市",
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
        label: "LINEで予約",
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

    // LIVE MODE: Section 01 (Flat-rate service offerings & nail care)
    section01: {
      id: "services",
      sectionNumber: "01",
      label: "Services & Pricing",
      eyebrow: "MENU & PRICING",
      title: "自爪をいたわる、明朗な定額コース",
      titleItalic: "Simple Flat Rates",
      subtitle: "追加料金のない、透明な施術メニュー",
      description:
        "すべてのメニューに甘皮ケア・整爪・指先保湿が含まれています。追加料金の不安なく、心からリラックスして手元時間をお楽しみいただけるよう、わかりやすい定額料金を設定しています。",
      badge: "全メニュー甘皮ケア・税込",
      body: "※表示価格はすべて税込です。お支払いは現金のほか、各種クレジットカード、PayPayに対応しています。",
      primaryAction: {
        label: "LINEで予約・相談する",
        href: "https://line.me",
      },
      items: [
        {
          id: "care",
          title: "自爪育成・美爪ケア",
          subtitle: "Natural Nail Care & Conditioning",
          eyebrow: "Basic Care",
          price: 5500,
          badge: "初回おすすめ",
          status: "60分",
          tags: ["green", "ケア重視"],
          description:
            "ジェルを塗布せず、自爪本来の健康と清潔感を育てるケア専門コース。お仕事柄ネイルができない方にも人気です。",
          body: "※オフが必要な場合は別途オフメニューをお選びください。",
          features: [
            "丁寧なウォーター甘皮ケア",
            "自爪の形・長さの調整（ファイリング）",
            "表面の艶出し・強化トリートメント",
            "オーガニックオイルによる指先保湿マッサージ",
          ],
          metadata: {
            accent: "green",
            duration: "60分",
            currency: "¥",
          },
        },
        {
          id: "single",
          title: "ワンカラー & グラデーション",
          subtitle: "Single Tone & Sheer Nuance",
          eyebrow: "Gel Color",
          price: 7700,
          badge: "オフィスネイル人気",
          status: "75分",
          tags: ["orange", "パラジェル"],
          description:
            "手肌が一番美しく見える絶妙な調色にこだわった単色コース。光の当たり方で表情が変わる透明感ある仕上がりです。",
          body: "※カラーの調色（ミキシング）も無料で承ります。",
          features: [
            "自爪を削らないパラジェルベース使用",
            "肌なじみの良い厳選50色以上のシアーカラー",
            "爪先まで美しい艶を保つトップコーティング",
            "ウォーター甘皮ケア・保湿仕上げ込み",
          ],
          metadata: {
            accent: "orange",
            duration: "75分",
            currency: "¥",
          },
        },
        {
          id: "nuance",
          title: "季節のニュアンスアート",
          subtitle: "Signature Hand-Painted Art",
          eyebrow: "Design Art",
          price: 9900,
          badge: "Moe's Signature",
          status: "90分",
          tags: ["pink", "シグネチャー"],
          description:
            "水彩のにじみや繊細な箔使いで仕上げるシグネチャーデザイン。日常の所作に溶け込む、主張しすぎないアートです。",
          body: "※デザインの細かなご要望もLINEにて事前相談可能です。",
          features: [
            "天然石・水彩・金箔を重ねる奥行きアート",
            "両手4〜6本のアート＋肌なじみベースカラー",
            "お持ち込み画像やイメージからの完全パーソナル調色",
            "自爪を傷めないパラジェル＋丁寧な甘皮ケア",
          ],
          metadata: {
            accent: "pink",
            duration: "90分",
            currency: "¥",
          },
        },
        {
          id: "off-repair",
          title: "丁寧なオフ & 亀裂補強",
          subtitle: "Gentle Gel Removal & Repair",
          eyebrow: "Maintenance",
          price: 3300,
          badge: "自爪保護重視",
          status: "45分",
          tags: ["yellow", "自爪保護"],
          description:
            "ジェルをお休みされる方や、他店ジェルの付け替えオフ。自爪の層を傷つけずに優しく丁寧に取り外します。",
          body: "※付け替えとセットの場合、自店オフは無料となります。",
          features: [
            "自爪を薄く削らないアセトンレス対応",
            "亀裂・割れ爪のシルク補強（1本 550円）",
            "自店付け替え時はオフ代無料サービス",
            "指先を乾燥から守るキューティクルリペア",
          ],
          metadata: {
            accent: "yellow",
            duration: "45分",
            currency: "¥",
          },
        },
      ],
    },

    // LIVE MODE: Section 02 (First-Time Visit Protocol, Parking & Arrival Guide)
    section02: {
      id: "guide",
      sectionNumber: "02",
      label: "First Visit Guide",
      eyebrow: "FIRST VISIT GUIDE",
      title: "初めてお越しいただく方へ",
      titleItalic: "Step by Step Guide",
      subtitle: "迷わず安心してお越しいただくための3つの流れ",
      description:
        "白山市の閑静な住宅街にあるプライベートサロンです。松任駅から車で2分、目の前には大きな公園があり、専用駐車場も完備。初めての場所へ行く不安がないよう、到着時はMoeが外までお出迎えいたします。",
      badge: "専用駐車場完備・お出迎えあり",
      body: "※当日の道順に迷われた際やお時間に遅れそうな場合も、公式LINEよりすぐにご連絡いただけます。",
      primaryAction: {
        label: "公式LINEで予約・相談する",
        href: "https://line.me",
      },
      items: [
        {
          id: "step-booking",
          title: "公式LINEで簡単メッセージ予約",
          subtitle: "Step 01 // Simple Chat Booking",
          eyebrow: "STEP 01",
          badge: "24時間受付",
          status: "LINE予約",
          tags: ["pink", "予約"],
          description:
            "友だち追加後、希望日時やお好みのデザイン写真を送信するだけのシンプルなやり取り。自動応答で空き枠の確認もスムーズに行え、事前のご質問にも丁寧にお答えします。",
          body: "※オフの有無や爪のお悩みも事前にチャットでお気軽にご相談いただけます。",
          features: [
            "ご希望の日時と希望メニューを送信",
            "持ち込みたいネイルデザイン写真の事前共有も可能",
            "空き状況や料金の確認をチャットで事前回答",
            "予約確定後に詳しい道順と駐車位置をご案内",
          ],
          metadata: {
            accent: "pink",
            stepNumber: "01",
            channel: "LINE Official",
          },
        },
        {
          id: "step-arrival",
          title: "専用駐車場 & 外でのお出迎え",
          subtitle: "Step 02 // Easy Parking & Greeting",
          eyebrow: "STEP 02",
          badge: "松任駅 車2分",
          status: "専用駐車場あり",
          tags: ["green", "駐車場"],
          description:
            "サロンの目の前には広々とした公園があり、敷地内にはわかりやすい専用駐車スペースをご用意。到着時はMoeが外までお出迎えしますので、インターホンを迷う心配もありません。",
          body: "※松任駅より車で2分。お車でお越しの方も安心してお停めいただけます。",
          features: [
            "敷地内にわかりやすい専用駐車スペース完備",
            "目印となる大きな公園のすぐ正面",
            "到着時はネイリストMoeが外でお出迎え",
            "住宅街でも迷わずそのままサロン内へご案内",
          ],
          metadata: {
            accent: "green",
            stepNumber: "02",
            transit: "松任駅 車2分 / 敷地内駐車場",
          },
        },
        {
          id: "step-sanctuary",
          title: "心地よいプライベート空間と施術",
          subtitle: "Step 03 // Relaxed Private Session",
          eyebrow: "STEP 03",
          badge: "完全個室制",
          status: "施術時間 60〜90分",
          tags: ["orange", "空間"],
          description:
            "自然光が差し込む木の温もりあるアトリエ。お好みの温かいお茶や音楽、アメニティを取り揃え、周りを気にせずゆったりとくつろげる1対1の心地よい施術時間をお届けします。",
          body: "※施術中のお過ごし方は自由です。お話を楽しみたい方も、静かに休まれたい方も心地よくお過ごしいただけます。",
          features: [
            "他のお客様と重ならない1対1の完全プライベート空間",
            "季節のハーブティーや温かいお飲み物サービス",
            "スマホ充電器やひざ掛けなど充実のアメニティ完備",
            "自爪をいたわる丁寧なカウンセリングと施術",
          ],
          metadata: {
            accent: "orange",
            stepNumber: "03",
            environment: "完全個室・アメニティ完備",
          },
        },
      ],
    },
    // =============================================================================
    // 02. LIVE COMMERCIAL SITE (JAPANESE) -> SECTION 03: ABOUT MOE
    // ==============================================================
    section03: {
      id: "about",
      sectionNumber: "03",
      label: "About Moe",
      eyebrow: "ATELIER & NAILIST",
      title: "手元を整え、日々に小さな彩りを",
      titleItalic: "Moe / Private Nailist",
      subtitle: "ネイリスト Moe について",
      description:
        "白山市の自宅の一室で、1対1の手元時間を大切にしています。お仕事や日常の所作に自然となじむ、やわらかな色味と自爪をいたわるケアをお届けします。",
      badge: "JNEC1級資格保持",
      body: "「サロンの慌ただしさが苦手な方にも、お茶を飲みながらのんびり過ごしていただけたら嬉しいです。」",
      primaryAction: {
        label: "LINEでお問い合わせ",
        href: "https://line.me",
      },
      items: [
        {
          id: "trust-license",
          title: "JNECネイリスト技能検定 1級",
          subtitle: "JNEC 1st Grade",
          eyebrow: "01",
          badge: "検定保持",
          description:
            "自爪への負担を抑えながら、健やかで美しい形を保つ丁寧な技術を大切にしています。",
          metadata: {
            accent: "pink",
            badgeNumber: "01",
          },
        },
        {
          id: "trust-hygiene",
          title: "ネイルサロン衛生管理士",
          subtitle: "Hygiene Standard",
          eyebrow: "02",
          badge: "衛生管理",
          description:
            "お一人ごとに器具の消毒と換気を徹底し、清潔な環境でお迎えいたします。",
          metadata: {
            accent: "green",
            badgeNumber: "02",
          },
        },
        {
          id: "trust-paragel",
          title: "自爪を削らないパラジェルベース",
          subtitle: "ParaGel Base",
          eyebrow: "03",
          badge: "自爪ケア",
          description:
            "爪の表面を削らずに密着させるジェルを使用し、爪の健康を守りながら彩りを添えます。",
          metadata: {
            accent: "yellow",
            badgeNumber: "03",
          },
        },
      ],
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
        { label: "FLAT-RATE MENU", href: "#services", indexNumber: "01" },
        { label: "PARKING & ACCESS", href: "#guide", indexNumber: "02" },
        { label: "THE ATELIER", href: "#about", indexNumber: "03" },
        { label: "NUANCE GALLERY", href: "#gallery", indexNumber: "04" },
        { label: "LINE CALENDAR", href: "#booking", indexNumber: "05" },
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
      title: "自然光が心地いい、",
      titleItalic: "私だけの手元時間",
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

    // EDUCATIONAL MODE: Section 01 (Deconstruction of Warm Minimalism principles)
    section01: {
      id: "services",
      sectionNumber: "01",
      label: "Aesthetic Foundations",
      eyebrow: "CORE CHARACTERISTICS",
      title: "The 4 Pillars of Warm Minimalism",
      titleItalic: "Design Architecture",
      subtitle: "Deconstructing Tactile, Organic Digital Spaces",
      description:
        "A systematic deconstruction of Warm Organic Minimalism: how tactile linen surfaces, human-centered curvature, grounded chromatic accents, and intentional emptiness replace cold digital sterile boxes with welcoming domestic warmth[cite: 27].",
      badge: "Editorial System Specs",
      body: "All four design rules maintain exact optical parity between Japanese Live and English Educational toggles[cite: 25, 26].",
      primaryAction: {
        label: "Explore Curriculum Specs",
        href: "#curriculum",
      },
      items: [
        {
          id: "canvas",
          title: "Tactile Linen Canvas",
          subtitle: "Ditching Clinical Whites",
          eyebrow: "Surface Theory",
          price: 1,
          badge: "Visual Substrate",
          status: "Base Layer",
          tags: ["green", "Substrate"],
          description:
            "Clinical white boxes create cognitive strain and institutional coldness[cite: 27]. By grounding the canvas in natural linen pulp and warm wood values, the interface mirrors artisanal stationery[cite: 27].",
          body: "References: Kenya Hara's 'White' and Scandinavian material design[cite: 27].",
          features: [
            "Warm linen base (#FBF8F4) replacing stark #FFFFFF[cite: 25, 27]",
            "Deep roasted espresso (#2D2724) avoiding harsh #000000[cite: 25, 27]",
            "Base-frequency 0.75 procedural SVG micro-noise texture[cite: 20, 23]",
            "Subtle diffused halos eliminating clinical edge fatigue[cite: 25, 27]",
          ],
          metadata: {
            accent: "green",
            ruleNumber: "Rule 01",
            principle: "Substrate Architecture",
          },
        },
        {
          id: "geometry",
          title: "Pill Radii & Organic Flow",
          subtitle: "Tactile Touch Comfort",
          eyebrow: "Geometry Scale",
          price: 2,
          badge: "Humanist Curves",
          status: "Shape System",
          tags: ["orange", "Geometry"],
          description:
            "Sharp 90-degree corners trigger unconscious visual caution[cite: 27]. Humanist contours inspired by Alvar Aalto's bent birch soften interface boundaries, inviting physical touch[cite: 27].",
          body: "Derived from Alvar Aalto's bent wood sanatorium philosophy[cite: 27].",
          features: [
            "Full 9999px pill geometry for buttons, chips, and meta badges[cite: 25, 27]",
            "Relaxed 16px to 20px card corner curvature for visual softness[cite: 27]",
            "Strict 44px+ touch-box boundary on mobile touch targets[cite: 26]",
            "Asymmetric organic framing mimicking natural wood and ceramics[cite: 25, 27]",
          ],
          metadata: {
            accent: "orange",
            ruleNumber: "Rule 02",
            principle: "Contour Softening",
          },
        },
        {
          id: "chroma",
          title: "Balanced Mid-Tone Accents",
          subtitle: "Personality Without Glare",
          eyebrow: "Chromatic System",
          price: 3,
          badge: "4-Tone Palette",
          status: "Color Harmony",
          tags: ["pink", "Palette"],
          description:
            "Instead of washed-out pastels or screaming neons, four mid-tone earth pigments inject creative cheer and visual hierarchy while remaining anchored to the neutral paper base[cite: 25, 27].",
          body: "Carefully calibrated to retain 4.5:1 contrast against warm linen[cite: 25, 26].",
          features: [
            "Terracotta Orange (#E08568) for warmth and prompt visibility[cite: 25, 27]",
            "Botanical Sage (#7E9677) denoting organic safety and verified state[cite: 25, 27]",
            "Rosy Blush Pink (#DE8698) guiding primary conversion CTAs[cite: 20, 25]",
            "Honey Butter Yellow (#E5AC44) as playful typographic accents[cite: 20, 25]",
          ],
          metadata: {
            accent: "pink",
            ruleNumber: "Rule 03",
            principle: "Chromatic Balance",
          },
        },
        {
          id: "ma-space",
          title: "Intentional Ma (余白) & Craft",
          subtitle: "Negative Space as Content",
          eyebrow: "Spatial Cadence",
          price: 4,
          badge: "Mingei Philosophy",
          status: "Layout Rhythm",
          tags: ["yellow", "Rhythm"],
          description:
            "Rooted in the Japanese concept of Ma (間), emptiness is treated as an active structural element[cite: 27]. Eliminating aggressive banners and complex dashboards establishes an unhurried, reassuring pace[cite: 27].",
          body: "Influenced by Sōetsu Yanagi's Mingei utilitarian folk-art movement[cite: 27].",
          features: [
            "Strict 1.5 line-height discipline preventing vertical sprawl[cite: 20, 27]",
            "Uncluttered negative space allowing photography to breathe[cite: 27]",
            "Predictable transparent flat pricing removing purchase anxiety[cite: 26]",
            "Authentic macro daylight photography over glossy stock flash[cite: 25, 27]",
          ],
          metadata: {
            accent: "yellow",
            ruleNumber: "Rule 04",
            principle: "Intentional Interval",
          },
        },
      ],
    },

    // EDUCATIONAL MODE: Section 02 (Lineage & Historical Roots of Warm Minimalism)
    section02: {
      id: "guide",
      sectionNumber: "02",
      label: "Lineage & Roots",
      eyebrow: "HISTORICAL ARCHAEOLOGY",
      title: "The Origins of Warm Minimalism",
      titleItalic: "From Folk Craft to Digital Calm",
      subtitle:
        "Three design traditions that replaced sterile tech boxes with human warmth.",
      description:
        "Warm Organic Minimalism emerged from the convergence of Japanese folk craft, Scandinavian organic functionalism, and independent print publishing. It rejects clinical gray dashboards in favor of tactile surfaces, intentional negative space, and domestic comfort[cite: 35].",
      badge: "3-Beat Historical Breakdown",
      body: "References: Kenya Hara's 'White', Sōetsu Yanagi's 'The Unknown Craftsman', and Alvar Aalto Foundation archives[cite: 35].",
      primaryAction: {
        label: "Explore Research Sources",
        href: "#curriculum",
      },
      items: [
        {
          id: "root-mingei",
          title: "Japanese Ma (間) & Mingei (民藝)",
          subtitle: "1920s // Intentional Emptiness & Everyday Craft",
          eyebrow: "ROOT 01",
          badge: "Japan 1920s",
          status: "Craft Philosophy",
          tags: ["pink", "Folk Craft"],
          description:
            "Founded by thinker Sōetsu Yanagi, the Mingei movement celebrated the unpretentious beauty of everyday handmade utilitarian objects[cite: 35]. Paired with the concept of Ma (intentional emptiness), space is treated as an active emotional element rather than a void to fill with UI clutter[cite: 35].",
          body: "Principle: Restraint honors the visitor's attention by eliminating aggressive visual noise[cite: 35].",
          features: [
            "Uncluttered negative space allowing typography to breathe[cite: 35]",
            "Reverence for natural textures, washi paper, and ceramics[cite: 35]",
            "Absence of urgent promotional badges and flashing banners[cite: 35]",
            "Vertical Japanese typographic rhythms honoring classical layout[cite: 35]",
          ],
          metadata: {
            accent: "pink",
            stepNumber: "01",
            era: "1920s Japan",
            source: "Sōetsu Yanagi & Kenya Hara[cite: 35]",
          },
        },
        {
          id: "root-scandinavian",
          title: "Scandinavian Organic Modernism",
          subtitle: "1930s–1950s // Humanist Bent Wood & Soft Radii",
          eyebrow: "ROOT 02",
          badge: "Nordic 1930s",
          status: "Material Modernism",
          tags: ["green", "Humanist Form"],
          description:
            "Architect Alvar Aalto rejected cold industrial tubular steel because it made sanatorium patients feel institutionalized[cite: 35]. By bending birch wood using steam, he proved that warm natural materials and soft radii make humans feel welcomed into a home sanctuary[cite: 35].",
          body: "Principle: Interfaces should invite gentle touch rather than impose sharp mechanical edges[cite: 35].",
          features: [
            "Replacing sharp 90-degree corners with relaxed curves and pill radii[cite: 35]",
            "Natural wood, linen, and clay color tokens over cold tech grays[cite: 35]",
            "Ergonomic, touch-friendly interactive targets designed for human hands[cite: 35]",
            "Soft organic accents and hand-drawn curves that humanize digital space[cite: 35]",
          ],
          metadata: {
            accent: "green",
            stepNumber: "02",
            era: "1930s–1950s Scandinavia",
            source: "Alvar Aalto Foundation Archives[cite: 35]",
          },
        },
        {
          id: "root-kinfolk",
          title: "The Indie Print Editorial Shift",
          subtitle: "2010s // The Pushback Against Flat Tech UI",
          eyebrow: "ROOT 03",
          badge: "Print 2010s",
          status: "Editorial Modernism",
          tags: ["orange", "Editorial Shift"],
          description:
            "In the 2010s, independent periodicals like Kinfolk rebelled against slick, glossy Silicon Valley flat design[cite: 35]. They reintroduced matte paper textures, natural window daylight, botanical ceramics, and calm serif type pairings into modern visual culture[cite: 32, 35].",
          body: "Principle: A digital layout can evoke the physical intimacy of reading a book by a sunny window[cite: 35].",
          features: [
            "Tactile SVG procedural paper noise applied to neutral canvas backgrounds[cite: 35]",
            "Classical Mincho and Garamond serifs scaled with generous line-height[cite: 35]",
            "Diffuse natural sunlight photography without harsh studio flashes[cite: 35]",
            "Quiet, confident pacing that builds trust through understated elegance[cite: 35]",
          ],
          metadata: {
            accent: "orange",
            stepNumber: "03",
            era: "2010s Independent Print",
            source: "Editorial Specimen Archives[cite: 35]",
          },
        },
      ],
    },

    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> SECTION 03: ARTISAN TRUST
    // =============================================================================
    section03: {
      id: "about",
      sectionNumber: "03",
      label: "Artisan Profile & Trust",
      eyebrow: "03 // ARTISAN PROFILE",
      title: "The Solo Artisan Atelier",
      titleItalic: "Humanizing Digital Trust",
      subtitle: "Introducing the Maker Behind the Screen",
      description:
        "For independent home studios, visitors look for the face and philosophy behind the work[cite: 16]. This section introduces Moe personally while highlighting essential certifications to eliminate hesitation[cite: 8, 16].",
      badge: "Trust Architecture",
      body: "Principle: Genuine approachability backed by baseline licensing builds faster psychological safety than corporate branding[cite: 16].",
      primaryAction: {
        label: "Inspect Trust Mechanics",
        href: "#curriculum",
      },
      items: [
        {
          id: "trust-license",
          title: "JNEC Grade 1 Certified",
          subtitle: "Technical Precision",
          eyebrow: "01",
          badge: "Credential",
          description:
            "Establishes foundational anatomical care and shaping expertise[cite: 16].",
          metadata: {
            accent: "pink",
            badgeNumber: "01",
          },
        },
        {
          id: "trust-hygiene",
          title: "Certified Hygiene Officer",
          subtitle: "Clean Environment",
          eyebrow: "02",
          badge: "Sanitation",
          description:
            "Reassures first-time guests of dedicated implement sanitation between sessions[cite: 16].",
          metadata: {
            accent: "green",
            badgeNumber: "02",
          },
        },
        {
          id: "trust-paragel",
          title: "Non-Sanding ParaGel",
          subtitle: "Nail Health First",
          eyebrow: "03",
          badge: "Material",
          description:
            "Protects the natural nail plate without abrasive buffing[cite: 8, 16].",
          metadata: {
            accent: "yellow",
            badgeNumber: "03",
          },
        },
      ],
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
