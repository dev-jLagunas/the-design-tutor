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
    clientName: "Nails by Moe (モエズネイルズ)",
    industry: "Private Home Nail Studio",
    location: "Hakusan, Ishikawa",
    targetAudience:
      "Local clients in Hakusan and Kanazawa looking for a quiet, one-on-one space for clean nail care and natural nuance designs without the noise or rush of a big salon.",
    aestheticGoal:
      "A warm, minimalist look based on the physical room: light cedar wood, bright natural window light, house plants, and soft earthy colors.",
    brandTone: ["Calm", "Down-to-Earth", "Clean", "Welcoming"],
    providedAssets: [
      "Starting from scratch with zero prior branding or photos",
      "Draft service list covering care, single colors, nuance art, and removal",
      "Formal JNEC nail licensing and hygiene certification records",
    ],
    coreChallenge:
      "Removing the awkwardness of visiting someone's house for an appointment by making parking obvious, showing upfront flat prices, proving formal qualifications, and keeping booking simple via LINE.",
    deliverables: [
      "Single-page mobile site introducing Moe and her private home studio",
      "Clear service menu with flat rates and realistic treatment times",
      "First-visit arrival guide covering parking and studio entry",
      "Photo gallery showcasing clean cuticle work and everyday nuance designs",
      "Direct LINE booking links with pre-filled inquiry text",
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
        { label: "メニュー・料金", href: "#services", indexNumber: "01" },
        { label: "初めての方へ", href: "#guide", indexNumber: "02" },
        { label: "サロン紹介", href: "#about", indexNumber: "03" },
        { label: "デザイン一覧", href: "#gallery", indexNumber: "04" },
        { label: "ご予約・アクセス", href: "#booking", indexNumber: "05" },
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
        { label: "CHARACTERISTICS", href: "#services", indexNumber: "01" },
        { label: "ORIGINS & PRINCIPLES", href: "#guide", indexNumber: "02" },
        {
          label: "COMMERCIAL STRATEGY",
          href: "#about",
          indexNumber: "03",
        },
        { label: "WHEN TO USE", href: "#gallery", indexNumber: "04" },
        { label: "CHEAT SHEET", href: "#booking", indexNumber: "05" },
      ],
      primaryAction: {
        label: "CHEAT SHEET",
        href: "#booking",
        variant: "primary",
      },
    },

    // =========================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> HERO
    // =========================================================================
    hero: {
      id: "hero",
      sectionNumber: "00",
      eyebrow: "STYLE BREAKDOWN // DESIGN 02",
      title: "WARM",
      titleItalic: "MINIMALISM",
      subtitle:
        "Deconstructing warm minimalism: linen backgrounds, soft rounded corners, and calm editorial serifs.",
      description:
        "Warm Organic Minimalism swaps out cold corporate grays and sterile whites for gentle linen tones, natural sunlight, and comfortable spacing. It creates an inviting, tactile space that makes personal services feel trustworthy and relaxed rather than clinical.",
      badge: "STYLE 02 // WARM MINIMALISM",
      status: "1-ON-1 PRIVATE STUDIO",
      heroImage: {
        src: "/images/design02/design02-hero-img.webp",
        alt: "Clean close-up photo of natural manicured nails resting on warm linen",
        caption: "Natural daylight macro photo on a textured linen surface",
      },
      primaryAction: {
        label: "CHEAT SHEET",
        href: "#booking",
      },
      secondaryAction: {
        label: "EXPLORE ORIGINS",
        href: "#guide",
      },
      // 3 Fast Metric Tidbits
      metrics: [
        {
          value: "1.45 : 1",
          label: "Relaxed Line Height",
          caption: "Generous vertical spacing for effortless reading",
        },
        {
          value: "#FBF8F4",
          label: "Linen Canvas",
          caption: "Warm off-white base that avoids bright screen glare",
        },
        {
          value: "9999px",
          label: "Soft Pill Radii",
          caption:
            "Fully rounded buttons and tags that feel friendly and tactile",
        },
      ],
      // 4 Ambient Floating Tags / Tidbits
      tags: [
        "Soft Borders",
        "Natural Window Light",
        "Warm Off-Black Text",
        "Shippori Mincho Serifs",
      ],
    },

    // =========================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> MAIN CHARACTERISTICS
    // =========================================================================
    section01: {
      id: "services",
      sectionNumber: "01",
      label: "Aesthetic Foundations",
      eyebrow: "CORE CHARACTERISTICS",
      title: "The Core Elements of Warm Minimalism",
      titleItalic: "Warm Minimalism.",
      subtitle: "Deconstructing Tactile, Organic Digital Spaces",
      description:
        "A clear look at how Warm Organic Minimalism works: using natural linen backgrounds, soft rounded shapes, grounded earth tones, and generous breathing room to make a website feel comfortable and welcoming instead of cold and corporate.",
      badge: "Design Breakdown",
      body: "These styling choices keep the exact same size, height, and spacing whether you view the live Japanese site or the English study mode.",
      primaryAction: {
        label: "View Style Rules",
        href: "#curriculum",
      },
      items: [
        {
          id: "canvas",
          title: "Warm Linen Background",
          subtitle: "Ditching Harsh Digital Whites",
          eyebrow: "Surface",
          price: 1,
          badge: "Background",
          status: "Base Layer",
          tags: ["green", "Color"],
          description:
            "Bright white screens cause eye strain and make personal sites feel clinical. Using a soft linen tone gives the page a warm paper-like feel that looks natural in everyday daylight.",
          body: "Focuses on material warmth and easy reading over high-glare contrast.",
          features: [
            "Soft linen base (#FBF8F4) instead of blinding bright white",
            "Warm dark brown text (#2D2724) to avoid harsh pitch black",
            "Subtle paper texture that adds tactile depth to flat screens",
            "Gentle surface contrast that keeps long reading easy on the eyes",
          ],
          metadata: {
            accent: "green",
            ruleNumber: "Item 01",
            principle: "Warm Base",
          },
        },
        {
          id: "geometry",
          title: "Pill Buttons & Soft Corners",
          subtitle: "Comfortable, Friendly Shapes",
          eyebrow: "Shapes",
          price: 2,
          badge: "Geometry",
          status: "Borders",
          tags: ["orange", "Layout"],
          description:
            "Sharp 90-degree corners can look rigid and aggressive. Softening cards and buttons into rounded curves and pill shapes makes interactive elements feel inviting and easy to tap.",
          body: "Uses natural curves that feel closer to woodcraft and ceramics than tech software.",
          features: [
            "Fully rounded pill shapes for buttons, tags, and badges",
            "Soft 16px to 20px rounded corners on content cards",
            "Generous tap areas on mobile so buttons are easy to hit",
            "Light borders that define sections without heavy drop shadows",
          ],
          metadata: {
            accent: "orange",
            ruleNumber: "Item 02",
            principle: "Soft Edges",
          },
        },
        {
          id: "chroma",
          title: "Balanced Earth Tones",
          subtitle: "Color Without the Glare",
          eyebrow: "Palette",
          price: 3,
          badge: "Accents",
          status: "Color Use",
          tags: ["pink", "Palette"],
          description:
            "Instead of washed-out pastels or loud fluorescent buttons, four cheerful earth tones highlight important details while keeping the layout grounded and calm.",
          body: "Tested to ensure all text stays easy to read against the linen background.",
          features: [
            "Terracotta orange for primary highlights and notifications",
            "Botanical sage green to signal confirmed dates and safety",
            "Rosy blush pink for friendly tags and category chips",
            "Honey yellow for playful accents and small icons",
          ],
          metadata: {
            accent: "pink",
            ruleNumber: "Item 03",
            principle: "Color Balance",
          },
        },
        {
          id: "ma-space",
          title: "Generous Breathing Room",
          subtitle: "Space That Lets Content Speak",
          eyebrow: "Spacing",
          price: 4,
          badge: "White Space",
          status: "Rhythm",
          tags: ["yellow", "Layout"],
          description:
            "Crowding a screen with banners and popups overwhelms visitors. Giving photos, prices, and text generous room to breathe creates a calm, unhurried pace that makes finding information effortless.",
          body: "Prioritizes quiet clarity so visitors never feel rushed or confused.",
          features: [
            "Relaxed line spacing for smooth, comfortable reading",
            "Open layout margins that let photography stand out",
            "Clear, upfront flat pricing with no hidden fine print",
            "Real daylight photos instead of staged stock photography",
          ],
          metadata: {
            accent: "yellow",
            ruleNumber: "Item 04",
            principle: "Open Rhythm",
          },
        },
      ],
    },
    // =========================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> ORIGINS
    // =========================================================================
    section02: {
      id: "guide",
      sectionNumber: "02",
      label: "Lineage & Roots",
      eyebrow: "DESIGN HISTORY & INFLUENCES",
      title: "Where Warm Minimalism Comes From",
      titleItalic: "Comes From.",
      subtitle:
        "Three design movements that replaced cold, clinical boxes with human comfort.",
      description:
        "Warm Organic Minimalism combines Japanese folk craft, Scandinavian furniture design, and modern independent magazines. Instead of treating a screen like a cold digital tool, it borrows textures, soft edges, and open space to make websites feel as welcoming as a quiet home.",
      badge: "Historical Roots",
      body: "How physical craft traditions shaped a calmer, more approachable way to build websites.",
      primaryAction: {
        label: "CHEAT SHEET",
        href: "#curriculum",
      },
      items: [
        {
          id: "root-mingei",
          title: "Japanese Folk Craft & Open Space",
          subtitle: "1920s // Practical Beauty & Breathing Room",
          eyebrow: "INFLUENCE 01",
          badge: "Japan 1920s",
          status: "Craft Philosophy",
          tags: ["pink", "Folk Craft"],
          description:
            "The Japanese Mingei movement focused on the simple, unpretentious beauty of everyday handmade tools. Paired with the concept of Ma (intentional empty space), it treats breathing room as a natural design element rather than an empty gap that needs to be crammed with buttons.",
          body: "Leaving open space respects the visitor's attention by cutting out visual noise.",
          features: [
            "Generous breathing room so photos and text never feel crowded",
            "Appreciation for natural textures like washi paper, wood, and clay",
            "No aggressive popups, flashing banners, or pushy sales alerts",
            "Balanced, upright text pacing that feels relaxed and orderly",
          ],
          metadata: {
            accent: "pink",
            stepNumber: "01",
            era: "1920s Japan",
            source: "Mingei & Japanese Aesthetics",
          },
        },
        {
          id: "root-scandinavian",
          title: "Scandinavian Organic Shapes",
          subtitle: "1930s–1950s // Bent Wood & Humanist Curves",
          eyebrow: "INFLUENCE 02",
          badge: "Nordic 1930s",
          status: "Furniture Design",
          tags: ["green", "Organic Form"],
          description:
            "Pioneering Finnish designer Alvar Aalto avoided cold metal furniture because he felt it made people feel like they were sitting in a hospital. By bending birch wood into gentle curves, he showed that natural materials and rounded edges instantly make a space feel warmer and more inviting.",
          body: "Buttons and cards should feel comfortable and natural to tap, not sharp and rigid.",
          features: [
            "Swapping sharp 90-degree corners for soft rounded cards and pill buttons",
            "Natural linen, wood, and warm clay tones instead of sterile tech grays",
            "Generous button sizes designed for comfortable tapping on mobile",
            "Gentle, organic outlines that make digital screens feel tactile",
          ],
          metadata: {
            accent: "green",
            stepNumber: "02",
            era: "1930s–1950s Scandinavia",
            source: "Nordic Modernism",
          },
        },
        {
          id: "root-kinfolk",
          title: "The Indie Magazine Revival",
          subtitle: "2010s // The Pushback Against Flat Tech Apps",
          eyebrow: "INFLUENCE 03",
          badge: "Print 2010s",
          status: "Editorial Print",
          tags: ["orange", "Print Revival"],
          description:
            "In the 2010s, independent lifestyle magazines pushed back against the sterile, hyper-glossy look of Silicon Valley apps. They brought back matte paper finishes, natural window sunlight, earthy ceramics, and relaxed serif fonts, proving that digital media could feel quiet and thoughtful.",
          body: "A web page can capture the calm, relaxed feel of reading a good book on a Sunday afternoon.",
          features: [
            "Subtle paper texture that gives flat screens an organic, tactile feel",
            "Warm, readable serif headlines with comfortable line spacing",
            "Real daytime photos taken in natural light instead of studio flash",
            "An unhurried pace that builds trust through quiet, clear details",
          ],
          metadata: {
            accent: "orange",
            stepNumber: "03",
            era: "2010s Independent Print",
            source: "Editorial Print Culture",
          },
        },
      ],
    },

    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> SECTION 03: CONVERSION & COMMERCIAL STRATEGY
    // =============================================================================
    section03: {
      id: "about",
      sectionNumber: "03",
      label: "Conversion & Commercial Strategy",
      eyebrow: "03 // WHY IT CONVERTS",
      title: "Designing for Trust, Not Just Aesthetics.",
      titleItalic: "Not Just Aesthetics.",
      subtitle:
        "The 4 business choices that turn hesitant visitors into paying clients.",
      description:
        "Visiting an independent home studio for the first time takes far more trust than walking into a commercial high-street chain. This section breaks down how clear information, real photos, and predictable flat pricing eliminate hesitation before a customer ever sends a message.",
      badge: "Conversion & Business Strategy",
      body: "Core takeaway: People do not book because a site looks pretty; they book because the site answers their practical worries about money, location, and safety right away.",
      primaryAction: {
        label: "Inspect Booking Strategy",
        href: "#booking",
      },
      items: [
        {
          id: "about-profile",
          title: "A Face Behind the Counter",
          subtitle: "Lowering First-Meeting Anxiety",
          eyebrow: "01",
          badge: "Personal Trust",
          description:
            "Showing Moe's face, her friendly tone, and her personal approach makes the experience feel welcoming rather than awkward. Customers know exactly who will greet them at the door, turning a potentially intimidating residential visit into a relaxed one-on-one appointment.",
          metadata: {
            accent: "pink",
            badgeNumber: "01",
            imageKey: "profile",
          },
        },
        {
          id: "about-license",
          title: "Proof of Formal Training",
          subtitle: "Beating Hobbyist Skepticism",
          eyebrow: "02",
          badge: "Verified Skill",
          description:
            "Independent practitioners often face skepticism about whether they are properly trained. Highlighting her top-level JNEC certification and strict sanitation practices reassures clients that their nails are in expert hands, not an uncertified hobbyist.",
          metadata: {
            accent: "orange",
            badgeNumber: "02",
            imageKey: "license",
          },
        },
        {
          id: "about-sanctuary",
          title: "Showing the Real Room",
          subtitle: "Taking the Mystery Out of Arrival",
          eyebrow: "03",
          badge: "Real Atmosphere",
          description:
            "Hiding an address behind 'DM for details' creates immediate doubt. Showing real daylight photos of the cedar wood interior, comfortable guest chair, and dedicated parking bay reassures drivers in Ishikawa that the space is safe, professional, and easy to reach.",
          metadata: {
            accent: "green",
            badgeNumber: "03",
            imageKey: "atelier",
          },
        },
        {
          id: "about-kodawari",
          title: "Zero-Surprise Flat Pricing",
          subtitle: "Preventing Checkout Shock",
          eyebrow: "04",
          badge: "Clear Value",
          description:
            "Commercial salon apps often hide extra fees for prep, nail removal, or single-finger art. Setting clear, all-inclusive flat rates with exact appointment durations builds trust instantly and helps clients pick a service without worrying about surprise upcharges.",
          metadata: {
            accent: "yellow",
            badgeNumber: "04",
            imageKey: "kodawari",
          },
        },
      ],
    },
    // =============================================================================
    // 03. EDUCATIONAL CURRICULUM (ENGLISH) -> SECTION 04: WHEN TO USE VS. AVOID
    // =============================================================================
    section04: {
      id: "gallery",
      sectionNumber: "04",
      label: "Application Matrix",
      eyebrow: "WHEN TO USE IT",
      title: "Where It Works,",
      titleItalic: "and where it fails.",
      subtitle: "Style should match what your user is trying to get done.",
      description:
        "Warm Organic Minimalism is built for calm, high-trust spaces where people want to feel comfortable and unhurried. It works wonders for independent creators and wellness brands, but breaks down completely when applied to data-heavy software or discount stores.",
      badge: "8 Practical Scenarios",
      body: "Rule of thumb: If your visitor is relaxing, browsing, or building personal trust, use it. If they are in a rush, tracking live data, or managing complex tools, skip it.",
      primaryAction: {
        label: "Jump to Booking Study",
        href: "#booking",
      },
      items: [
        {
          id: "app-01-studios",
          title: "Private Studios & Solo Makers",
          subtitle: "1-on-1 Services & Ateliers",
          eyebrow: "01",
          badge: "When to Use",
          status: "Recommended",
          tags: ["green", "Best Fit"],
          description:
            "Independent nail artists, ceramicists, tailors, and private consultants. The warm tones and soft edges make a small business feel personal, established, and welcoming.",
          features: [
            "Lowers anxiety for first-time visitors entering a private space",
            "Makes 1-on-1 appointments feel like an exclusive retreat",
            "Allows close-up craft photography to take center stage",
          ],
          metadata: {
            accent: "green",
            course: "Personal Craft",
            image:
              "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=900&auto=format&fit=crop", // Ceramic potter hands shaping clay
          },
        },
        {
          id: "app-02-wellness",
          title: "Mindful Hospitality & Cafes",
          subtitle: "Tea Rooms, Day Spas & Bakeries",
          eyebrow: "02",
          badge: "When to Use",
          status: "Recommended",
          tags: ["green", "Best Fit"],
          description:
            "Calm neighborhood cafes, independent bakeries, and day spas. Linen backgrounds and warm lighting give visitors a taste of the peaceful atmosphere before they arrive.",
          features: [
            "Translates physical wood and linen interiors directly onto the screen",
            "Eliminates aggressive popups so browsing feels relaxing",
            "Shows off simple, high-quality ingredients and quiet spaces",
          ],
          metadata: {
            accent: "green",
            course: "Hospitality",
            image:
              "https://plus.unsplash.com/premium_photo-1664970900025-1e3099ca757a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // Warm minimal sunlit coffee shop counter
          },
        },
        {
          id: "app-03-goods",
          title: "Small-Batch Handcrafted Goods",
          subtitle: "Clean Skincare & Natural Ceramics",
          eyebrow: "03",
          badge: "When to Use",
          status: "Recommended",
          tags: ["orange", "Best Fit"],
          description:
            "Organic skincare, handmade ceramics, and ethical home goods. Soft palettes emphasize clean materials and honest production methods without flashy sales gimmicks.",
          features: [
            "Focuses attention on product texture rather than neon discount tags",
            "Builds credibility for higher pricing through thoughtful craft",
            "Keeps checkout simple, straightforward, and calm",
          ],
          metadata: {
            accent: "orange",
            course: "Artisan Goods",
            image:
              "https://images.unsplash.com/photo-1536936812504-0e77dc3f0b40?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // Glass dropper bottle and neutral skincare setup
          },
        },
        {
          id: "app-04-movement",
          title: "Yoga & Movement Studios",
          subtitle: "Pilates, Breathwork & Wellness",
          eyebrow: "04",
          badge: "When to Use",
          status: "Recommended",
          tags: ["orange", "Best Fit"],
          description:
            "Intimate movement spaces and wellness practitioners. Soft rounded buttons and open layouts create an inviting atmosphere for beginners who might find traditional gyms intimidating.",
          features: [
            "Replaces competitive gym intensity with approachable health",
            "Makes class schedules and instructor bios easy to read",
            "Encourages unhurried trial bookings via simple direct messaging",
          ],
          metadata: {
            accent: "orange",
            course: "Wellness",
            image:
              "https://images.unsplash.com/photo-1593164842264-854604db2260?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // Peaceful morning yoga pose in sunlight
          },
        },
        {
          id: "app-05-dashboards",
          title: "Data Dashboards & Analytics",
          subtitle: "Fintech, Spreadsheets & Metrics",
          eyebrow: "05",
          badge: "When to Avoid",
          status: "Avoid",
          tags: ["pink", "Poor Fit"],
          description:
            "Financial platforms, analytics consoles, and developer tools. Generous line spacing and soft linen contrast make large data tables nearly impossible to scan quickly.",
          features: [
            "Wastes valuable screen real estate needed for dense tables",
            "Low-contrast earth tones make data columns blur together",
            "Rounded cards add unnecessary visual padding around charts",
          ],
          metadata: {
            accent: "pink",
            course: "Data Density",
            image:
              "https://images.unsplash.com/photo-1707762890671-52ef6d6f51e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // Complex digital analytics charts and numbers
          },
        },
        {
          id: "app-06-discounts",
          title: "High-Volume Discount Stores",
          subtitle: "Flash Sales & Bargain Marketplaces",
          eyebrow: "06",
          badge: "When to Avoid",
          status: "Avoid",
          tags: ["pink", "Poor Fit"],
          description:
            "Clearance outlets, wholesale stores, and impulse buy apps. These businesses rely on high-energy urgency, countdown timers, and bold price cuts that clash with a calm aesthetic.",
          features: [
            "Soft earth tones cannot create purchase urgency or FOMO",
            "Gentle layouts slow down impulse buyers looking for quick deals",
            "Muted badges hide discount percentages instead of highlighting them",
          ],
          metadata: {
            accent: "pink",
            course: "Urgency Sales",
            image:
              "https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?q=80&w=900&auto=format&fit=crop", // Bright red SALE discount signs in retail racks
          },
        },
        {
          id: "app-07-gaming",
          title: "Gaming & Competitive Sports",
          subtitle: "Esports, Streaming & Gaming Hubs",
          eyebrow: "07",
          badge: "When to Avoid",
          status: "Avoid",
          tags: ["yellow", "Poor Fit"],
          description:
            "Competitive gaming portals, hardware shops, and streaming overlays. The tranquil linen palette drains the kinetic, high-octane excitement users expect from gaming platforms.",
          features: [
            "Earthy tones feel completely out of place in dark digital gaming setups",
            "Soft transitions feel sluggish compared to instant mechanical snap",
            "Pill buttons lack the sharp, technical edge gamers gravitate toward",
          ],
          metadata: {
            accent: "yellow",
            course: "High Energy",
            image:
              "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop", // Neon backlit mechanical keyboard and gaming setup
          },
        },
        {
          id: "app-08-utilities",
          title: "Transit & Emergency Services",
          subtitle: "Train Timetables & Urgent Portals",
          eyebrow: "08",
          badge: "When to Avoid",
          status: "Avoid",
          tags: ["yellow", "Poor Fit"],
          description:
            "Public transit trackers, flight boards, and medical utility portals. When someone is catching a train in direct sunlight, they need stark high-contrast text, not warm aesthetic subtleties.",
          features: [
            "Soft off-white linen washes out outdoors under bright direct sun",
            "Editorial serifs take longer to read at a hurried glance",
            "Deliberate white space forces extra scrolling during emergencies",
          ],
          metadata: {
            accent: "yellow",
            course: "Public Utility",
            image:
              "https://images.unsplash.com/photo-1619025873875-59dfdd2bbbd6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // Subway platform transit signage and rapid train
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
      label: "Front-End Cheat Sheet",
      eyebrow: "05 // QUICK CHEAT SHEET",
      title: "Design Tokens &",
      titleItalic: "CSS Setup.",
      subtitle:
        "The core tokens, type pairings, and curves used to build this look.",
      description:
        "These are the practical CSS variables, font rules, and spacing tokens used throughout this design. You do not need a massive framework to get this feel; these basic building blocks are what give the site its warm, tactile finish.",
      badge: "Production Cheat Sheet",
      body: "Copy what you need. These tokens keep spacing, color contrast, and rounded shapes consistent across the whole page.",
      primaryAction: {
        label: "Copy CSS Tokens",
        href: "#booking",
      },
      items: [
        {
          id: "tokens-palette",
          title: "Base Canvas & Accent Colors",
          subtitle: "Warm Linen Base & 4 Earthy Accents",
          eyebrow: "TOKEN GROUP 01",
          badge: "Colors",
          status: "Palette Tokens",
          tags: ["pink", "Colors"],
          description:
            "Replaces glaring white backgrounds with a gentle linen tone, and swaps harsh pitch black text for a soft espresso brown.",
          features: [
            "--color-bg: #FBF8F4 (Warm Linen Background)",
            "--color-surface: #F4ECE1 (Soft Clay / Wood Accent)",
            "--color-text: #2D2724 (Deep Espresso Brown Text)",
            "--accent-pink: #DE8698 | --accent-yellow: #E5AC44",
            "--accent-orange: #E08568 | --accent-green: #7E9677",
          ],
          metadata: {
            accent: "pink",
            tokenType: "color",
            copyPayload:
              ":root {\n  --color-bg: #fbf8f4;\n  --color-surface: #f4ece1;\n  --color-card: #ffffff;\n  --color-border: #e8ded1;\n  --color-border-strong: #d8c7b5;\n  --color-text: #2d2724;\n  --color-text-secondary: #6e635c;\n  --color-muted: #9c8f85;\n  --accent-orange: #e08568;\n  --accent-green: #7e9677;\n  --accent-pink: #de8698;\n  --accent-yellow: #e5ac44;\n}",
          },
        },
        {
          id: "tokens-typography",
          title: "Type Hierarchy & Line Pacing",
          subtitle: "Editorial Display Serif Paired with Clean Gothic",
          eyebrow: "TOKEN GROUP 02",
          badge: "Typography",
          status: "Type Tokens",
          tags: ["orange", "Typography"],
          description:
            "A disciplined two-family system that pairs an expressive Mincho serif for titles with a clean, high-legibility Gothic sans for details and navigation.",
          features: [
            "Display Serif: Shippori Mincho for calm, warm headlines",
            "Body Sans: Zen Kaku Gothic New for crisp, readable UI copy",
            "Line Height: Tight 1.25 for large titles and 1.50 for body paragraphs",
            "Letter Spacing: Relaxed display titles and wide 0.22em tracking on vertical accents",
          ],
          metadata: {
            accent: "orange",
            tokenType: "typography",
            copyPayload:
              ":root {\n  --font-display: 'Shippori Mincho', 'Yu Mincho', serif;\n  --font-body: 'Zen Kaku Gothic New', sans-serif;\n  --line-height-tight: 1.25;\n  --line-height-normal: 1.5;\n}",
          },
        },
        {
          id: "tokens-geometry",
          title: "Soft Corners & Pill Radii",
          subtitle: "Touch-Friendly Contours",
          eyebrow: "TOKEN GROUP 03",
          badge: "Corner Radii",
          status: "Shapes",
          tags: ["yellow", "Geometry"],
          description:
            "Replaces sharp boxy corners with soft curves and pill shapes that look natural and feel great to tap on mobile screens.",
          features: [
            "--radius-pill: 9999px (Buttons, badges, and status pills)",
            "--radius-lg: 18px (Main content cards and modal boxes)",
            "--radius-md: 12px (Nested image previews and service blocks)",
            "--radius-sm: 8px (Small controls, tags, and icons)",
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
          title: "Smooth Transitions & Soft Shadows",
          subtitle: "Unhurried Easing & Subtle Depth",
          eyebrow: "TOKEN GROUP 04",
          badge: "Motion",
          status: "Transitions",
          tags: ["green", "Transitions"],
          description:
            "Smooth hover lifts and soft warm shadows that give elements tactile depth without bouncy or distracting animations.",
          features: [
            "--transition-smooth: 220ms cubic-bezier(0.16, 1, 0.3, 1)",
            "Hover Micro-lift: translateY(-1px) to translateY(-2px)",
            "Warm Card Shadow: Soft diffused drop shadow with warm brown undertones",
            "Modal Backdrop: Subtle dark brown blur without completely hiding the page",
          ],
          metadata: {
            accent: "green",
            tokenType: "motion",
            copyPayload:
              ":root {\n  --transition-smooth: 220ms cubic-bezier(0.16, 1, 0.3, 1);\n  --line-height-tight: 1.25;\n  --line-height-normal: 1.5;\n}",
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
        title: "DESIGN 02",
        subtitle: "Warm Organic Minimalism Design System",
        tagline: "Tactile Editorial Architecture for Boutique Service Brands",
      },
      navigation: [
        { label: "01 CHARACTERISTICS", href: "#services" },
        { label: "02 ORIGINS & PRINCIPLES", href: "#guide" },
        { label: "03 COMMERCIAL STRATEGY", href: "#about" },
        { label: "04 WHEN TO USE", href: "#gallery" },
        { label: "05 CHEAT SHEET", href: "#booking" },
      ],
      curriculumRecap: [
        "A clean two-font pairing: Shippori Mincho for warm titles and Zen Kaku Gothic for easy reading",
        "A soft linen background (#FBF8F4) with subtle paper texture instead of harsh bright white",
        "Smooth horizontal cards on mobile that let you browse without clunky full-screen popups",
        "Effortless page navigation with gentle scrolling and large, thumb-friendly tap targets",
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
        "Built as an open design case study. Feel free to inspect, adapt, and use these ideas.",
    },
  },

  // ===========================================================================
  // 04. CASE STUDY TEARDOWN & COMMERCIAL RATIONALE
  // ===========================================================================
  caseStudy: {
    angle:
      "A real-world client build for an independent home nail studio in Hakusan, launching initially as a part-time weekend and evening service. Built in close collaboration with the owner from intake to launch, the site solves the primary handoff from social media discovery: visitors find her through visual Instagram posts, but land here to get clear answers on pricing, location, credibility, and booking without the clutter of a rigid backend system.",
    decisions: [
      {
        area: "Frictionless LINE Booking Terminal",
        choice:
          "Skipped building a heavy database or custom booking engine in favor of a direct LINE connection with pre-formatted inquiry text.",
        rationale:
          "Because the studio is opening with weekend and evening slots, a multi-step booking system would add maintenance overhead and user friction. LINE allows clients to tap once, paste their preferred timing, and share reference photos directly in chat.",
      },
      {
        area: "Information Density vs. Warm Minimalism",
        choice:
          "Structured content into interactive tabs, expandable accordions, and subtle visual indicators rather than long walls of text.",
        rationale:
          "Minimalism easily fails when a business must share real logistics like pricing, prep, and parking. Breaking dense information into clear, expandable modules preserves breathing room while ensuring practical details remain fast to find.",
      },
      {
        area: "Japanese Typography & Vertical Rhythm",
        choice:
          "Integrated vertical writing modes (writing-mode: vertical-rl) for key Japanese accents and section spines paired with Shippori Mincho and Zen Kaku Gothic New.",
        rationale:
          "Honors traditional Japanese editorial pacing while maintaining strict optical sizing and line-height limits (1.25 for titles, 1.5 for body) so the layout never balloons across screen sizes.",
      },
      {
        area: "Micro-Interactions & Affordance Cues",
        choice:
          "Added gentle hover states, soft accent glows, active pill highlights, and temporary guide cues to interactive elements.",
        rationale:
          "Minimal interfaces run the risk of looking flat or non-clickable. Clear, polite interactive feedback reassures users that items can be tapped, expanded, or toggled without aggressive animations.",
      },
      {
        area: "GSAP Pinned Rails & Horizontal Motion",
        choice:
          "Used horizontal pinned scroll tracks for the trust and lineage sections, balanced by an image-forward gallery.",
        rationale:
          "Pacing alternates between informative structured reads and visual breathing space, letting the high-resolution nail and interior photography anchor the page without overwhelming the user.",
      },
      {
        area: "Pixel-Strict Mobile Responsive Rigor",
        choice:
          "Locked down critical touch targets, explicit pixel constraints, and absolute positioning anchors across mobile viewports.",
        rationale:
          "Prevents layout jumps or unexpected wrapping when users switch orientations or browse on smaller phone screens, keeping buttons thumb-friendly and exceeding 44px.",
      },
    ],
    scrapped: [
      "Scrapped a full-fledged calendar booking database; manual scheduling via direct LINE chat fits part-time launch hours far better and allows personal client communication from day one.",
    ],
    takeaway:
      "Good minimalism does not mean withholding practical facts. By pairing warm textures and unhurried editorial pacing with transparent pricing, parking guidance, and one-tap messaging, a personal home studio achieves genuine commercial trust.",
    hypothesis: {
      primaryGoal:
        "Bridge the gap between casual Instagram photo discovery and real, confident appointment inquiries for a new private residential salon.",
      signals: [
        {
          vector: "Zero Pricing & Service Doubts",
          expectedOutcome:
            "Flat-rate pricing cards with exact durations (e.g. 90 min) and clear inclusions eliminate hesitation around surprise salon upcharges.",
        },
        {
          vector: "Arrival & Parking Certainty",
          expectedOutcome:
            "Prominently displaying dedicated parking bay details and station proximity removes the common anxiety of driving to a private residential address.",
        },
        {
          vector: "High-Intent Chat Conversion",
          expectedOutcome:
            "One-tap LINE buttons with pre-filled session templates make reaching out feel low-pressure, resulting in higher inquiry-to-booking rates.",
        },
      ],
    },
  },
};
