import type { DesignMovementPayload } from "~/types/schema";

export const moesNailsMovement: DesignMovementPayload = {
  // Add these two fields at the root level:
  id: "warm-organic-moes-nails",
  slug: "moes-nails",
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
        href: "#booking",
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
        src: "/images/design02/design02-hero-img.webp",
        alt: "ナチュラルなニュアンスネイルが映える手元",
        caption: "自然光が差し込むアトリエでの施術例",
      },
      primaryAction: {
        label: "LINEで予約",
        href: "#booking", // was "#section-booking"
      },
      secondaryAction: {
        label: "施術メニューと料金",
        href: "#guide", // was "#section-services"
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
          badge: "萌のピック",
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
    // =============================================================================
    section03: {
      id: "about",
      sectionNumber: "03",
      label: "About Moe",
      eyebrow: "ATELIER & NAILIST",
      title: "手元を整え、日々に小さな彩りを",
      titleItalic: "Moe / Private Nailist",
      subtitle: "ネイリスト Moe とアトリエの想い",
      description:
        "白山市の自宅の一室で、1対1の手元時間を大切にしています。お仕事や日常の所作に自然となじむやわらかな色味と、自爪を健やかに育てる丁寧なケアをお届けします。",
      badge: "JNEC1級資格保持・完全個室",
      body: "「大型サロンの慌ただしさやお喋りが少し苦手な方にも、お茶を飲みながらのんびり羽を休めていただけたら嬉しいです。」",
      primaryAction: {
        label: "LINEでお問い合わせ",
        href: "#booking",
      },
      items: [
        {
          id: "about-profile",
          title: "ネイリスト Moe について",
          subtitle: "Private Artisan Profile",
          eyebrow: "01",
          badge: "ネイリスト紹介",
          description:
            "石川県白山市出身。慌ただしい日常から少し離れ、自分だけの時間を安心して過ごせる場所を作りたいという想いから、自宅の一室に完全予約制のプライベートアトリエを開きました。お一人おひとりの生活スタイルや爪の癖に寄り添い、無理のない自然な美しさを引き出します。",
          metadata: {
            accent: "pink",
            badgeNumber: "01",
            imageKey: "profile",
          },
        },
        {
          id: "about-license",
          title: "JNECネイリスト技能検定 1級",
          subtitle: "JNEC 1st Grade License & Proof",
          eyebrow: "02",
          badge: "国家資格保持",
          description:
            "実技・衛生・爪構造の深い知識を証明するJNEC最高峰の1級資格を保持。確かな基礎技術があるからこそ、自爪を削らず薄くしないケアと、浮きにくく美しいフォルム形成を両立できます。ネイルサロン衛生管理士としての器具消毒も徹底しています。",
          metadata: {
            accent: "orange",
            badgeNumber: "02",
            imageKey: "license",
          },
        },
        {
          id: "about-sanctuary",
          title: "自然光と木が香るアトリエ空間",
          subtitle: "Sunlit Room & Private Space",
          eyebrow: "03",
          badge: "アトリエ空間",
          description:
            "大きな窓からやわらかな光が差し込む、無垢の杉板と白を基調とした静かなお部屋です。他のお客様と顔を合わせることのない完全個室。お好みの温かいお茶や心地よい音楽とともに、人目を気にせずくつろいでいただけます。",
          metadata: {
            accent: "green",
            badgeNumber: "03",
            imageKey: "atelier",
          },
        },
        {
          id: "about-kodawari",
          title: "手肌に溶け込む調色と自爪育成のこだわり",
          subtitle: "Signature Kodawari & Craft",
          eyebrow: "04",
          badge: "施術のこだわり",
          description:
            "主張しすぎず指先を長く綺麗に見せる絶妙なパーソナル調色（ミキシング）と、爪を削らないパラジェルベースの選定がこだわりです。ただ飾るだけでなく、丁寧な甘皮ウォーターケアで自爪そのものを健康で美しい形へと育てていきます。",
          metadata: {
            accent: "yellow",
            badgeNumber: "04",
            imageKey: "kodawari",
          },
        },
      ],
    },

    // =============================================================================
    // 02. LIVE COMMERCIAL SITE (JAPANESE) -> SECTION 04: DESIGN ARCHIVE (8 LOOKS)
    // =============================================================================
    section04: {
      id: "gallery",
      sectionNumber: "04",
      label: "Design Archive",
      eyebrow: "DESIGN ARCHIVE",
      title: "手肌に馴染むニュアンスネイル",
      titleItalic: "Natural Light Lookbook",
      subtitle: "日常にすっと溶け込む、飾らない美しさを提案します。",
      description:
        "自然光のもとで美しく映える、透明感と奥行きにこだわったデザイン帖。お持ち込み画像からのパーソナル調色や、自爪をいたわるケア仕上げまで幅広くお仕立てします。",
      badge: "デザインアーカイブ",
      body: "※すべてのデザインはお客様のお手元の色味や生活スタイルに合わせて微調整いたします。",
      primaryAction: {
        label: "LINEでデザインを相談する",
        href: "https://line.me",
      },
      items: [
        {
          id: "look-01",
          title: "水彩ペールピンク & 極細金箔",
          subtitle: "Watercolor Pale Pink & Gold Leaf",
          eyebrow: "01",
          badge: "人気 No.1",
          status: "90分",
          tags: ["pink", "ニュアンス"],
          metadata: {
            accent: "pink",
            course: "季節のニュアンスアート",
            image: "/images/design02/design02-sect04-img-1.webp",
          },
        },
        {
          id: "look-02",
          title: "素肌感シアーベージュ & 艶トップ",
          subtitle: "Clean Skin-Tone Blush",
          eyebrow: "02",
          badge: "オフィス定番",
          status: "75分",
          tags: ["orange", "シアー"],
          metadata: {
            accent: "orange",
            course: "ワンカラー & グラデーション",
            image: "/images/design02/design02-sect04-img-2.webp",
          },
        },
        {
          id: "look-03",
          title: "くすみセージ & テラコッタマーブル",
          subtitle: "Muted Sage & Terracotta Marble",
          eyebrow: "03",
          badge: "アースカラー",
          status: "90分",
          tags: ["green", "ニュアンス"],
          metadata: {
            accent: "green",
            course: "季節のニュアンスアート",
            image: "/images/design02/design02-sect04-img-3.webp",
          },
        },
        {
          id: "look-04",
          title: "自爪育成 ウォーターケア仕上げ",
          subtitle: "Natural High-Shine Buffing",
          eyebrow: "04",
          badge: "美爪ケア",
          status: "60分",
          tags: ["yellow", "自爪ケア"],
          metadata: {
            accent: "yellow",
            course: "自爪育成・美爪ケア",
            image: "/images/design02/design02-sect04-img-4.webp",
          },
        },
        {
          id: "look-05",
          title: "乳白シロップ & シェルグラデーション",
          subtitle: "Milky Syrup & Crushed Shells",
          eyebrow: "05",
          badge: "透け感",
          status: "90分",
          tags: ["pink", "シグネチャー"],
          metadata: {
            accent: "pink",
            course: "季節のニュアンスアート",
            image:
              "https://images.unsplash.com/photo-1754951661104-2a13d50d4741?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
          },
        },
        {
          id: "look-06",
          title: "モカベージュ & ニュアンスマグネット",
          subtitle: "Soft Mocha & Fine Magnet Shimmer",
          eyebrow: "06",
          badge: "微粒子ラメ",
          status: "80分",
          tags: ["orange", "マグネット"],
          metadata: {
            accent: "orange",
            course: "ワンカラー & グラデーション",
            image:
              "https://images.unsplash.com/photo-1754799670410-b282791342c3?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
          },
        },
        {
          id: "look-07",
          title: "淡色オリーブ & 天然石インクアート",
          subtitle: "Pale Olive & Mineral Ink Layer",
          eyebrow: "07",
          badge: "インク調色",
          status: "90分",
          tags: ["green", "天然石"],
          metadata: {
            accent: "green",
            course: "季節のニュアンスアート",
            image:
              "https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
          },
        },
        {
          id: "look-08",
          title: "ハニーアンバー & 凹凸クリアライン",
          subtitle: "Honey Amber & 3D Clear Contour",
          eyebrow: "08",
          badge: "立体アート",
          status: "90分",
          tags: ["yellow", "立体アート"],
          metadata: {
            accent: "yellow",
            course: "季節のニュアンスアート",
            image: "/images/design02/design02-sect04-img-2.webp",
          },
        },
      ],
    },

    // =============================================================================
    // 02. LIVE COMMERCIAL SITE (JAPANESE) -> SECTION 05: RESERVATION & CONTACT
    // =============================================================================
    section05: {
      id: "booking",
      sectionNumber: "05",
      label: "Reservation & Contact",
      eyebrow: "RESERVATION & CONTACT",
      title: "空き状況のご確認・ご予約",
      titleItalic: "Direct LINE & Atelier Access",
      subtitle: "土日祝と平日夜（18:00〜）を中心に完全個室にて営業中",
      description:
        "お仕事帰りや休日のゆったりとした時間に。公式LINEよりお好みのデザイン写真やご希望日時をお送りいただくだけで、スムーズにご案内いたします。お電話やメールでのお問い合わせも受け付けております。",
      badge: "完全予約制・即日LINE受付",
      body: "※施術中はお電話に出られない場合がございます。LINEメッセージをいただけますと確認次第折り返しご連絡いたします。",
      primaryAction: {
        label: "公式LINEで予約・相談する",
        href: "https://line.me/R/ti/p/@moesnails",
      },
      // Template pre-fill message for quick copy
      prefillMessage:
        "【予約・相談希望】\n氏名：\n希望メニュー：\n希望日時：第1希望 (月/日 時〜) / 第2希望 (月/日 時〜)\nオフの有無：あり / なし\n備考・爪のお悩み：",
      contactInfo: {
        lineId: "@moesnails",
        phone: "076-200-XXXX",
        email: "contact@moes-nails.jp",
        address: "石川県白山市徳丸町 (松任駅 車2分 / 敷地内専用駐車場あり)",
        googleMapsUrl: "https://maps.google.com/?q=Hakusan+Ishikawa+Japan",
        hours: "土日祝 9:00〜18:00 / 平日夜 18:00〜21:00 (水曜定休)",
      },
      items: [
        {
          id: "contact-line",
          title: "公式LINEで直通メッセージ",
          subtitle: "Recommended Booking Method",
          eyebrow: "BEST & FASTEST",
          badge: "推奨",
          status: "24時間受付",
          tags: ["pink", "LINE公式"],
          description:
            "友だち追加後、定型テンプレートをそのまま送信いただけます。持ち込みデザインの写真共有や、事前のお悩み相談も1対1で気軽に行えます。",
          metadata: {
            accent: "pink",
            channel: "LINE",
            actionType: "link",
            value: "https://line.me/R/ti/p/@moesnails",
            displayValue: "@moesnails",
          },
        },
        {
          id: "contact-phone",
          title: "お電話でのお問い合わせ",
          subtitle: "Direct Phone Call",
          eyebrow: "PHONE INQUIRY",
          badge: "当日相談",
          status: "受付時間内",
          tags: ["orange", "電話"],
          description:
            "当日の道順案内や緊急のご連絡はこちらへ。ワンタップで発信、または番号のコピーが可能です。",
          metadata: {
            accent: "orange",
            channel: "Phone",
            actionType: "tel",
            value: "076-200-XXXX",
            displayValue: "076-200-XXXX",
          },
        },
        {
          id: "contact-email",
          title: "メールでのお問い合わせ",
          subtitle: "Direct Email Address",
          eyebrow: "EMAIL INQUIRY",
          badge: "アドレスコピー",
          status: "24時間受付",
          tags: ["yellow", "メール"],
          description:
            "取材・協業・その他お問い合わせ用アドレスです。ワンタップでアドレスをクリップボードにコピーできます。",
          metadata: {
            accent: "yellow",
            channel: "Email",
            actionType: "copy",
            value: "contact@moes-nails.jp",
            displayValue: "contact@moes-nails.jp",
          },
        },
        {
          id: "contact-location",
          title: "アトリエ所在地 & 専用駐車場",
          subtitle: "Studio Access & Parking",
          eyebrow: "ACCESS & MAP",
          badge: "敷地内駐車場",
          status: "松任駅 車2分",
          tags: ["green", "マップ"],
          description:
            "白山市徳丸町の閑静な住宅街。目印となる公園正面に位置し、敷地内に専用駐車場を完備。到着時はMoeが外までお出迎えいたします。",
          metadata: {
            accent: "green",
            channel: "Maps",
            actionType: "map",
            value: "https://maps.google.com/?q=Hakusan+Ishikawa+Japan",
            displayValue: "石川県白山市徳丸町",
          },
        },
      ],
    },

    // =============================================================================
    // 02. LIVE COMMERCIAL SITE (JAPANESE) -> FOOTER
    // =============================================================================
    footer: {
      id: "footer",
      brand: {
        title: "Nails by Moe",
        subtitle: "自爪育成・プライベートネイルサロン",
        tagline: "手元を整え、日々に小さな彩りを。",
      },
      navigation: [
        { label: "施術帖・料金", href: "#services" },
        { label: "初訪案内", href: "#guide" },
        { label: "技術・想い", href: "#about" },
        { label: "意匠録", href: "#gallery" },
        { label: "予約・相談", href: "#booking" },
      ],
      salonInfo: {
        location: "石川県白山市（完全予約制プライベートアトリエ）",
        access: "専用駐車場完備 / 詳細な道順はご予約確定時にお伝えします",
        hours: "9:30 - 18:00（不定休 / 完全予約制）",
        credentials: "JNECネイリスト技能検定1級・ネイルサロン衛生管理士保持",
      },
      actions: {
        primary: {
          label: "公式LINEで予約・相談する",
          href: "https://line.me/R/ti/p/@moesnails",
        },
        backToTop: {
          label: "ページ上部へ戻る",
          href: "#hero",
        },
      },
      copyright: "© 2026 Nails By Moe. All rights reserved.",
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
        src: "/images/design02/design02-hero-img.webp",
        alt: "Tactile editorial close-up of natural nuance manicured hands",
        caption: "Natural daylight macro capture under linen background",
      },
      primaryAction: {
        label: "LINEで予約",
        href: "#booking", // was "#section-booking"
      },
      secondaryAction: {
        label: "施術メニューと料金",
        href: "#guide", // was "#section-services"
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
      subtitle: "The 4 Vectors of Solo Practitioner Authority",
      description:
        "For independent home-based studios, visitors need to connect with the human behind the craft. This section establishes emotional rapport, verifiable technical credentials, physical space clarity, and artistic philosophy to dissolve first-time booking hesitation[cite: 9, 11].",
      badge: "Artisan Trust Architecture",
      body: "Principle: Combining approachable personal storytelling with verified formal licensing builds faster psychological safety than generic corporate branding[cite: 9, 11].",
      primaryAction: {
        label: "Inspect Trust Mechanics",
        href: "#booking",
      },
      items: [
        {
          id: "about-profile",
          title: "The Maker Behind the Screen",
          subtitle: "Personal Narrative & Tone of Voice",
          eyebrow: "01",
          badge: "Persona Vector",
          description:
            "Introduces Moe as an approachable local creator rather than an aloof luxury institution. Establishing her voice and face early lowers interpersonal social friction, assuring guests that appointments are quiet, low-pressure, and conversational[cite: 9, 11].",
          metadata: {
            accent: "pink",
            badgeNumber: "01",
            imageKey: "profile",
          },
        },
        {
          id: "about-license",
          title: "JNEC Grade 1 Verification",
          subtitle: "Defeating Informal Hobbyist Skepticism",
          eyebrow: "02",
          badge: "Credential Proof",
          description:
            "The top-tier credential in Japanese nail technique. Displaying formal qualification alongside hygiene officer status provides empirical proof of anatomical expertise, directly answering the user's primary doubt: 'Is this practitioner properly trained?'[cite: 9, 11]",
          metadata: {
            accent: "orange",
            badgeNumber: "02",
            imageKey: "license",
          },
        },
        {
          id: "about-sanctuary",
          title: "The Domestic Sanctuary Spec",
          subtitle: "Environmental Transparency & Comfort",
          eyebrow: "03",
          badge: "Spatial Vector",
          description:
            "Photographs of the cedar wood walls, natural window daylight, and indoor plants demystify the private residence. Removing visual ambiguity about where the client will sit turns the home setting from a source of anxiety into an exclusive sanctuary[cite: 9, 11].",
          metadata: {
            accent: "green",
            badgeNumber: "03",
            imageKey: "atelier",
          },
        },
        {
          id: "about-kodawari",
          title: "Artisan Kodawari & Nuance Craft",
          subtitle: "Differentiated Technique & Nail Health",
          eyebrow: "04",
          badge: "Craft Philosophy",
          description:
            "Highlights non-sanding ParaGel, organic water cuticle prep, and custom nuanced color-mixing. Articulating Moe's specific technical boundaries positions the service around nail plate longevity and understated daily elegance rather than speed or volume[cite: 9, 11].",
          metadata: {
            accent: "yellow",
            badgeNumber: "04",
            imageKey: "kodawari",
          },
        },
      ],
    },

    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> SECTION 04: APPLICATION BOUNDARIES
    // =============================================================================
    section04: {
      id: "gallery",
      sectionNumber: "04",
      label: "Application Boundaries",
      eyebrow: "04 // APPLICATION RULES",
      title: "When to Use vs. When to Avoid",
      titleItalic: "Contextual Design Viability",
      subtitle:
        "Analyzing where warm organic minimalism succeeds and where it fails[cite: 19].",
      description:
        "Aesthetic systems must align with functional constraints and cognitive task goals. Warm Organic Minimalism prioritizes domestic intimacy, low optical fatigue, and interpersonal trust over high-density data parsing[cite: 19].",
      badge: "8 Viability Criteria",
      body: "Principle: Restraint and tactile surfaces comfort the visitor, but dense transactional utilities require higher border structure[cite: 19].",
      primaryAction: {
        label: "Explore Research Matrix",
        href: "#curriculum",
      },
      items: [
        {
          id: "edu-app-01",
          title: "Private Studios & Solo Artisans",
          subtitle: "Independent Creators & Ateliers",
          eyebrow: "01",
          badge: "High Fit",
          status: "Recommended[cite: 19]",
          tags: ["green", "Best Fit"],
          metadata: {
            accent: "green",
            course: "Artisan Trust Architecture",
            image:
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-02",
          title: "Mindful Hospitality & Tea Salons",
          subtitle: "Day Spas, Cafes & Bathhouses",
          eyebrow: "02",
          badge: "High Fit",
          status: "Recommended[cite: 19]",
          tags: ["orange", "Best Fit"],
          metadata: {
            accent: "orange",
            course: "Tactile Hospitality Spec",
            image:
              "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-03",
          title: "Sustainable & Small-Batch Goods",
          subtitle: "Clean Skincare & Organic Ceramics",
          eyebrow: "03",
          badge: "High Fit",
          status: "Recommended[cite: 19]",
          tags: ["pink", "Best Fit"],
          metadata: {
            accent: "pink",
            course: "Artisanal Retail Model",
            image:
              "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-04",
          title: "Holistic Health & Movement Studios",
          subtitle: "Yoga Ateliers & Breathwork",
          eyebrow: "04",
          badge: "High Fit",
          status: "Recommended[cite: 19]",
          tags: ["yellow", "Best Fit"],
          metadata: {
            accent: "yellow",
            course: "Sensory Calming Architecture",
            image:
              "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-05",
          title: "High-Density Data Dashboards",
          subtitle: "Fintech, Dev Consoles & Analytics",
          eyebrow: "05",
          badge: "Poor Fit",
          status: "Avoid[cite: 19]",
          tags: ["pink", "Avoid"],
          metadata: {
            accent: "pink",
            course: "Grid Density Conflict",
            image:
              "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-06",
          title: "High-Volume Discount E-Commerce",
          subtitle: "Flash Sales & Bargain Marketplaces",
          eyebrow: "06",
          badge: "Poor Fit",
          status: "Avoid[cite: 19]",
          tags: ["orange", "Avoid"],
          metadata: {
            accent: "orange",
            course: "Urgency Incompatibility",
            image:
              "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-07",
          title: "Fast-Paced Action & Competitive Gaming",
          subtitle: "Esports, FPS Hubs & Neon Arenas",
          eyebrow: "07",
          badge: "Poor Fit",
          status: "Avoid[cite: 19]",
          tags: ["green", "Avoid"],
          metadata: {
            accent: "green",
            course: "Pacing & Contrast Friction",
            image:
              "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=900&auto=format&fit=crop",
          },
        },
        {
          id: "edu-app-08",
          title: "Enterprise ERP & Logistics Suites",
          subtitle: "Multi-Tier Tabular Workspaces",
          eyebrow: "08",
          badge: "Poor Fit",
          status: "Avoid[cite: 19]",
          tags: ["yellow", "Avoid"],
          metadata: {
            accent: "yellow",
            course: "Information Density Limits",
            image:
              "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=900&auto=format&fit=crop",
          },
        },
      ],
    },

    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> SECTION 05: FRONT-END CHEAT SHEET
    // =============================================================================
    section05: {
      id: "booking",
      sectionNumber: "05",
      label: "Implementation Cheat Sheet",
      eyebrow: "05 // FRONT-END CHEAT SHEET",
      title: "Front-End Implementation & Tokens",
      titleItalic: "Technical Architecture Reference",
      subtitle:
        "Production tokens, font metrics, and interaction curves ready for copy-paste[cite: 31].",
      description:
        "A complete reference manual of CSS custom properties, optical typography pairings, and micro-interaction curves establishing Warm Organic Minimalism[cite: 31]. All tokens can be copied directly into modern front-end design systems[cite: 31].",
      badge: "Design Token Reference",
      body: "Reference: Derived from Scandinavian bent-wood ergonomics and Japanese Ma spacing disciplines[cite: 31].",
      primaryAction: {
        label: "Copy Design System Tokens",
        href: "#booking",
      },
      items: [
        {
          id: "tokens-palette",
          title: "Color Palette & Canvas Tokens",
          subtitle: "Warm Linen Substrate & 4 Mid-Tone Accents[cite: 31, 32]",
          eyebrow: "TOKEN GROUP 01",
          badge: "CSS Variables",
          status: "Production Ready",
          tags: ["pink", "Color Tokens"],
          description:
            "Substitutes harsh digital white (#FFF) with natural warm linen (#FBF8F4) and pure black (#000) with roasted espresso (#2D2724)[cite: 31, 32].",
          features: [
            "--color-bg: #FBF8F4 (Warm Linen Base)[cite: 31, 32]",
            "--color-surface: #F4ECE1 (Soft Clay / Wood)[cite: 31, 32]",
            "--color-text: #2D2724 (Roasted Espresso)[cite: 31, 32]",
            "--accent-pink: #DE8698 | --accent-yellow: #E5AC44[cite: 31, 32]",
            "--accent-orange: #E08568 | --accent-green: #7E9677[cite: 31, 32]",
          ],
          metadata: {
            accent: "pink",
            tokenType: "color",
            copyPayload:
              ":root {\n  --color-bg: #fbf8f4;\n  --color-surface: #f4ece1;\n  --color-card: #ffffff;\n  --color-border: #e8ded1;\n  --color-border-strong: #d8c7b5;\n  --color-text: #2d2724;\n  --color-text-secondary: #6e635c;\n  --color-muted: #9c8f85;\n  --accent-orange: #e08568;\n  --accent-green: #7e9677;\n  --accent-pink: rgb(222, 134, 152);\n  --accent-yellow: #e5ac44;\n}",
          },
        },
        {
          id: "tokens-typography",
          title: "Typography Scale & Lineage",
          subtitle: "Strict 2-Family Editorial System[cite: 31, 32]",
          eyebrow: "TOKEN GROUP 02",
          badge: "Font Pairings",
          status: "Dual-Locale Matched",
          tags: ["orange", "Typography"],
          description:
            "Optical line-height capping at 1.5 to eliminate vertical sprawl while maintaining relaxed editorial Mincho pacing[cite: 31, 32].",
          features: [
            "Display EN: Cormorant Garamond / Display JA: Shippori Mincho[cite: 31, 32]",
            "Body EN: Plus Jakarta Sans / Body JA: Zen Kaku Gothic New[cite: 31, 32]",
            "Line-Height Disciplines: Tight (1.25) / Normal (1.50)[cite: 31]",
            "Letter-Spacing: Display (-0.01em) / Vertical Editorial (0.22em)[cite: 32]",
          ],
          metadata: {
            accent: "orange",
            tokenType: "typography",
            copyPayload:
              ":root {\n  --font-display: 'Shippori Mincho', 'Cormorant Garamond', serif;\n  --font-body: 'Zen Kaku Gothic New', 'Plus Jakarta Sans', sans-serif;\n  --line-height-tight: 1.25;\n  --line-height-normal: 1.5;\n}",
          },
        },
        {
          id: "tokens-geometry",
          title: "Pill Geometry & Organic Radii",
          subtitle: "Soft Humanist Contours[cite: 31, 32]",
          eyebrow: "TOKEN GROUP 03",
          badge: "Radius Scale",
          status: "Touch Friendly",
          tags: ["yellow", "Geometry"],
          description:
            "Replaces sharp mechanical 90-degree corners with tactile curves derived from Alvar Aalto's bent wood principles[cite: 31].",
          features: [
            "--radius-pill: 9999px (Interactive buttons, chips, tags)[cite: 31, 32]",
            "--radius-lg: 18px (Structural containers and modal shells)[cite: 31, 32]",
            "--radius-md: 12px (Nested preview media & image cards)[cite: 32]",
            "--radius-sm: 8px (Inner chips, controls, touch targets)[cite: 32]",
          ],
          metadata: {
            accent: "yellow",
            tokenType: "geometry",
            copyPayload:
              ":root {\n  --radius-xs: 4px;\n  --radius-sm: 8px;\n  --radius-md: 12px;\n  --radius-lg: 18px;\n  --radius-pill: 9999px;\n}",
          },
        },
        {
          id: "tokens-motion",
          title: "Easing Curves & Tactile Shadows",
          subtitle: "Unhurried Physics Pacing[cite: 31]",
          eyebrow: "TOKEN GROUP 04",
          badge: "Motion Physics",
          status: "Low Fatigue",
          tags: ["green", "Transitions"],
          description:
            "Gentle ease-out deceleration curves avoiding aggressive spring bounce or disorienting digital snap[cite: 31].",
          features: [
            "--transition-smooth: 220ms cubic-bezier(0.16, 1, 0.3, 1)[cite: 31]",
            "Hover Lift: translateY(-2px) to translateY(-4px)[cite: 31]",
            "Warm Shadow: 0 4px 20px rgba(45, 39, 36, 0.03)[cite: 31]",
            "Active Scrim: rgba(45, 39, 36, 0.55) with 6px-8px backdrop blur",
          ],
          metadata: {
            accent: "green",
            tokenType: "motion",
            copyPayload:
              ":root {\n  --transition-smooth: 220ms cubic-bezier(0.16, 1, 0.3, 1);\n  --warm-shadow: 0 4px 20px rgba(45, 39, 36, 0.03);\n}",
          },
        },
      ],
    },
    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> FOOTER
    // =============================================================================
    footer: {
      id: "footer",
      brand: {
        title: "Movement 02",
        subtitle: "Warm Organic Minimalism Design System",
        tagline: "Tactile Editorial Architecture for Boutique Service Brands",
      },
      navigation: [
        { label: "01 Specs & Pillars", href: "#services" },
        { label: "02 Interaction Guide", href: "#guide" },
        { label: "03 Artisan Trust", href: "#about" },
        { label: "04 Style Archive", href: "#gallery" },
        { label: "05 System Manifest", href: "#booking" },
      ],
      curriculumRecap: [
        "Strict 2-font system: Shippori Mincho display alongside Zen Kaku Gothic body",
        "Subtle tactile noise overlay and 60-30-10 palette anchored on #FBF8F4",
        "Zero-overlap mobile slide cards replacing bloated full-screen overlays",
        "Linear anchor jumps with smooth easing and touch targets exceeding 44px",
      ],
      citations: [
        {
          source: "JNEC (Japan Nailist Examination Center)",
          note: "Technical skill certification guidelines & hygiene management standards",
        },
        {
          source: "Kinfolk & Cereal Magazine Editorial Layouts",
          note: "Whitespace ratios, vertical spine typesetting, and typography rhythm",
        },
        {
          source: "ParaGel Japan Official Documentation",
          note: "Non-sanding nail plate preservation and gentle water prep workflows",
        },
      ],
      actions: {
        primary: {
          label: "Inspect Full Design System",
          href: "#booking",
        },
        backToTop: {
          label: "Return to Top",
          href: "#hero",
        },
      },
      copyright:
        "Movement 02 Curriculum Spec. Built for personal study and reference.",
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
