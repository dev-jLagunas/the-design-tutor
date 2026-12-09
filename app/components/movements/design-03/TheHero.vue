<!-- components/movements/design-03/TheHero.vue -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import gsap from "gsap";
import { useShowcaseStore } from "~/stores/useShowcaseStore";

interface SequenceFrame {
  src: string;
  label: string;
}

interface HeroMetric {
  value: string;
  label: string;
  caption?: string;
}

interface HeroContent {
  id: string;
  sectionNumber: string;
  eyebrow: string;
  title: string;
  titleItalic: string;
  subtitle: string;
  description: string;
  badge: string;
  status: string;
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  metrics: HeroMetric[];
  tags: string[];
}

interface LoupeState {
  active: boolean;
  x: number;
  y: number;
  pctX: number;
  pctY: number;
}

const store = useShowcaseStore();
const heroRootRef = ref<HTMLElement | null>(null);
let gsapCtx: gsap.Context | null = null;

const hero = computed<HeroContent>(() => {
  const sections = store.activeSections as Record<string, any> | undefined;
  const h = sections?.hero ?? {};

  return {
    id: h.id ?? "hero",
    sectionNumber: h.sectionNumber ?? "00",
    eyebrow: h.eyebrow ?? "DROP 01 // VENICE BEACH, CA",
    title: h.title ?? "SERIOUS OPTICS.",
    titleItalic: h.titleItalic ?? "ZERO SERIOUS ATTITUDE.",
    subtitle:
      h.subtitle ??
      "Runway-grade statement sunglasses engineered with shatterproof UV400 lenses, custom Italian acetate, and zero luxury markup.",
    description: h.description ?? "",
    badge: h.badge ?? "06 DEBUT FRAMES",
    status: h.status ?? "UV400 LAB CERTIFIED",
    primaryAction: {
      label: h.primaryAction?.label ?? "SHOP THE 6 FRAMES",
      href: h.primaryAction?.href ?? "#collection",
    },
    secondaryAction: {
      label: h.secondaryAction?.label ?? "INSPECT LAB SPECS",
      href: h.secondaryAction?.href ?? "#specs",
    },
    metrics: Array.isArray(h.metrics) ? (h.metrics as HeroMetric[]) : [],
    tags: Array.isArray(h.tags) ? (h.tags as string[]) : [],
  };
});

// =========================================================================
// STOP-MOTION SEQUENCE 00: TOP-ROW PURE SUNGLASSES REEL
// =========================================================================
const fallbackFrame: SequenceFrame = {
  src: "/images/design03/lens1-a.webp",
  label: "SUNPUNCH debut sunglasses frame 1",
};

const heroGlassesSequence: SequenceFrame[] = [
  {
    src: "/images/design03/lens1-a.webp",
    label: "SUNPUNCH sunglasses silhouette 1",
  },
  {
    src: "/images/design03/lens1-b.webp",
    label: "SUNPUNCH sunglasses silhouette 2",
  },
  {
    src: "/images/design03/lens1-c.webp",
    label: "SUNPUNCH sunglasses silhouette 3",
  },
  {
    src: "/images/design03/lens1-d.webp",
    label: "SUNPUNCH sunglasses silhouette 4",
  },
];

// =========================================================================
// STOP-MOTION SEQUENCE 01: 4-FRAME MODEL REEL
// =========================================================================
const modelSequence: SequenceFrame[] = [
  {
    src: "/images/design03/lens2-d.webp",
    label: "Model wearing SUNPUNCH frame 1",
  },
  {
    src: "/images/design03/lens2-a.webp",
    label: "Model wearing SUNPUNCH frame 2",
  },
  {
    src: "/images/design03/lens2-b.webp",
    label: "Model wearing SUNPUNCH frame 3",
  },
  {
    src: "/images/design03/lens2-c.webp",
    label: "Model wearing SUNPUNCH frame 4",
  },
];

// =========================================================================
// STOP-MOTION SEQUENCE 02: 4-FRAME PRODUCT PACKSHOT REEL
// =========================================================================
const productSequence: SequenceFrame[] = [
  {
    src: "/images/design03/model1-a.webp",
    label: "SUNPUNCH sunglasses angle 1",
  },
  {
    src: "/images/design03/model1-b.webp",
    label: "SUNPUNCH sunglasses angle 2",
  },
  {
    src: "/images/design03/model1-c.webp",
    label: "SUNPUNCH sunglasses angle 3",
  },
  {
    src: "/images/design03/model1-d.webp",
    label: "SUNPUNCH sunglasses angle 4",
  },
];

// =========================================================================
// SECTION TRANSITION CRAWLER: 01 – 06 PROMINENT CUTOUT EYEWEAR
// =========================================================================
const crawlerFrames = [
  { num: "01", src: "/images/design03/lens1-b.webp" },
  { num: "02", src: "/images/design03/lens1-c.webp" },
  { num: "03", src: "/images/design03/lens2-a.webp" },
  { num: "04", src: "/images/design03/lens3-a.webp" },
  { num: "05", src: "/images/design03/lens3-b.webp" },
  { num: "06", src: "/images/design03/lens2-b.webp" },
];

const heroGlassesIdx = ref(0);
const modelFrameIdx = ref(0);
const productFrameIdx = ref(0);

const loupes = reactive<
  Record<"heroGlasses" | "model" | "product", LoupeState>
>({
  heroGlasses: { active: false, x: 0, y: 0, pctX: 50, pctY: 50 },
  model: { active: false, x: 0, y: 0, pctX: 50, pctY: 50 },
  product: { active: false, x: 0, y: 0, pctX: 50, pctY: 50 },
});

const handleLoupeEnter = (
  key: "heroGlasses" | "model" | "product",
  e: MouseEvent,
) => {
  loupes[key].active = true;
  handleLoupeMove(key, e);
};

const handleLoupeMove = (
  key: "heroGlasses" | "model" | "product",
  e: MouseEvent,
) => {
  const target = e.currentTarget as HTMLElement | null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

  loupes[key].x = x;
  loupes[key].y = y;
  loupes[key].pctX = rect.width > 0 ? (x / rect.width) * 100 : 50;
  loupes[key].pctY = rect.height > 0 ? (y / rect.height) * 100 : 50;
};

const handleLoupeLeave = (key: "heroGlasses" | "model" | "product") => {
  loupes[key].active = false;
};

let heroGlassesTimer: ReturnType<typeof setInterval> | null = null;
let modelTimer: ReturnType<typeof setInterval> | null = null;
let productTimer: ReturnType<typeof setInterval> | null = null;

const currentHeroGlassesFrame = computed<SequenceFrame>(() => {
  return (
    heroGlassesSequence[heroGlassesIdx.value % heroGlassesSequence.length] ??
    fallbackFrame
  );
});

const currentModelFrame = computed<SequenceFrame>(() => {
  return (
    modelSequence[modelFrameIdx.value % modelSequence.length] ?? fallbackFrame
  );
});

const currentProductFrame = computed<SequenceFrame>(() => {
  return (
    productSequence[productFrameIdx.value % productSequence.length] ??
    fallbackFrame
  );
});

const stopTimers = () => {
  if (heroGlassesTimer) clearInterval(heroGlassesTimer);
  if (modelTimer) clearInterval(modelTimer);
  if (productTimer) clearInterval(productTimer);
  heroGlassesTimer = null;
  modelTimer = null;
  productTimer = null;
};

const startStopMotion = () => {
  stopTimers();

  heroGlassesTimer = setInterval(() => {
    if (!loupes.heroGlasses.active) {
      heroGlassesIdx.value =
        (heroGlassesIdx.value + 1) % heroGlassesSequence.length;
    }
  }, 550);

  modelTimer = setInterval(() => {
    if (!loupes.model.active) {
      modelFrameIdx.value = (modelFrameIdx.value + 1) % modelSequence.length;
    }
  }, 650);

  productTimer = setInterval(() => {
    if (!loupes.product.active) {
      productFrameIdx.value =
        (productFrameIdx.value + 1) % productSequence.length;
    }
  }, 800);
};

const scrollToHref = (href: string) => {
  if (!href || !href.startsWith("#")) return;
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

onMounted(() => {
  startStopMotion();

  if (heroRootRef.value) {
    gsapCtx = gsap.context(() => {
      gsap.from(".gsap-bento-card", {
        y: 20,
        scale: 0.97,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        delay: 0.14,
        ease: "back.out(1.4)",
        clearProps: "transform",
      });

      gsap.from(".gsap-seam-sticker", {
        scale: 0,
        rotation: -20,
        opacity: 0,
        duration: 0.42,
        stagger: 0.07,
        delay: 0.36,
        ease: "back.out(1.8)",
      });
    }, heroRootRef.value);
  }
});

onBeforeUnmount(() => {
  stopTimers();
  if (gsapCtx) {
    gsapCtx.revert();
  }
});
</script>

<template>
  <section :id="hero.id" ref="heroRootRef" class="hero-section">
    <div class="container">
      <div class="bento-grid">
        <!-- =================================================================
             6 FLOATING STICKER PLACEHOLDERS (Scatter left & right with tiles)
             ================================================================= -->
        <div
          data-exit-dir="left"
          class="seam-sticker seam-sticker-a gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot A"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path
              d="M13 2L4 14H11L10 22L20 10H13L13 2Z"
              fill="#FF4D00"
              stroke="#0E0E11"
              stroke-width="2"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <div
          data-exit-dir="right"
          class="seam-sticker seam-sticker-b gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot B"
        >
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
            <circle
              cx="12"
              cy="12"
              r="5"
              fill="#FFE600"
              stroke="#0E0E11"
              stroke-width="2"
            />
            <path
              d="M12 2V4M12 20V22M2 12H4M20 12H22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07"
              stroke="#0E0E11"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div
          data-exit-dir="left"
          class="seam-sticker seam-sticker-c gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot C"
        >
          <svg viewBox="0 0 28 14" width="22" height="11" fill="none">
            <path
              d="M1 3.5H11.5L10.3 10.5C10.1 11.6 9.1 12.5 8 12.5H4.2C3 12.5 2 11.6 1.8 10.4L1 3.5Z"
              fill="#0038FF"
              stroke="#0E0E11"
              stroke-width="1.8"
            />
            <path
              d="M16.5 3.5H27L26.2 10.4C26 11.6 25 12.5 23.8 12.5H20C18.9 12.5 17.9 11.6 17.7 10.5L16.5 3.5Z"
              fill="#0038FF"
              stroke="#0E0E11"
              stroke-width="1.8"
            />
            <path
              d="M11.2 4.5C12.8 3.6 15.2 3.6 16.8 4.5"
              stroke="#0E0E11"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div
          data-exit-dir="right"
          class="seam-sticker seam-sticker-d gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot D"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path
              d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
              fill="#D8FF38"
              stroke="#0E0E11"
              stroke-width="2"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <div
          data-exit-dir="left"
          class="seam-sticker seam-sticker-e gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot E"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="#FF1F8F"
              stroke="#0E0E11"
              stroke-width="2"
            />
            <path
              d="M8.5 12.2L10.8 14.5L15.8 9.5"
              stroke="#FFFFFF"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <div
          data-exit-dir="right"
          class="seam-sticker seam-sticker-f gsap-seam-sticker"
          aria-hidden="true"
          title="Custom sticker slot F"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path
              d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
              stroke="#0E0E11"
              stroke-width="2.8"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <!-- -----------------------------------------------------------------
             TILE 01 (TOP LEFT): MAIN STATEMENT CARD -> EXITS LEFT
             ----------------------------------------------------------------- -->
        <article
          data-exit-dir="left"
          class="card bento-tile tile-headline gsap-bento-card"
        >
          <div class="tile-top-bar">
            <span class="eyebrow text-secondary">{{ hero.eyebrow }}</span>
            <span class="eyebrow hide-xs">{{ hero.badge }}</span>
          </div>

          <div class="headline-stack">
            <h1 class="font-display hero-main-title">
              {{ hero.title }}
              <span class="title-accent-block">{{ hero.titleItalic }}</span>
            </h1>

            <p class="hero-subtitle hide-xs">
              {{ hero.subtitle }}
            </p>
          </div>

          <p v-if="hero.description" class="text-xs text-secondary hero-desc">
            {{ hero.description }}
          </p>
        </article>

        <!-- -----------------------------------------------------------------
             TILE 01B (TOP CENTER): PURE SUNGLASSES SEQUENCE -> EXITS LEFT
             ----------------------------------------------------------------- -->
        <article
          data-exit-dir="left"
          class="card bento-tile tile-media-card tile-hero-glasses gsap-bento-card"
          @mouseenter="(e) => handleLoupeEnter('heroGlasses', e)"
          @mousemove="(e) => handleLoupeMove('heroGlasses', e)"
          @mouseleave="() => handleLoupeLeave('heroGlasses')"
        >
          <div class="full-bleed-media hero-glasses-viewport">
            <img
              :src="currentHeroGlassesFrame.src"
              :alt="currentHeroGlassesFrame.label"
              class="full-bleed-img"
            />

            <div
              v-if="loupes.heroGlasses.active"
              class="magnifier-rig"
              aria-hidden="true"
              :style="{
                left: `${loupes.heroGlasses.x}px`,
                top: `${loupes.heroGlasses.y}px`,
              }"
            >
              <div
                class="magnifier-lens"
                :style="{
                  backgroundImage: `url('${currentHeroGlassesFrame.src}')`,
                  backgroundPosition: `${loupes.heroGlasses.pctX}% ${loupes.heroGlasses.pctY}%`,
                }"
              >
                <span class="lens-glint"></span>
              </div>
              <span class="magnifier-handle"></span>
            </div>
          </div>
        </article>

        <!-- -----------------------------------------------------------------
             TILE 02 (TOP RIGHT): MODEL SEQUENCE CARD -> EXITS RIGHT
             ----------------------------------------------------------------- -->
        <div data-exit-dir="right" class="tile-model-wrapper gsap-bento-card">
          <div
            class="shape-box shape-star hero-star-corner"
            style="--shape-bg: var(--accent-pink); color: #ffffff"
          >
            <span class="star-micro-text">100%<br />UV400</span>
          </div>

          <article
            class="card bento-tile tile-media-card"
            @mouseenter="(e) => handleLoupeEnter('model', e)"
            @mousemove="(e) => handleLoupeMove('model', e)"
            @mouseleave="() => handleLoupeLeave('model')"
          >
            <span class="frame-number-pill" aria-live="polite">
              {{ modelFrameIdx + 1 }} / {{ modelSequence.length }}
            </span>

            <div class="full-bleed-media model-viewport">
              <img
                :src="currentModelFrame.src"
                :alt="currentModelFrame.label"
                class="full-bleed-img"
              />

              <div
                v-if="loupes.model.active"
                class="magnifier-rig"
                aria-hidden="true"
                :style="{
                  left: `${loupes.model.x}px`,
                  top: `${loupes.model.y}px`,
                }"
              >
                <div
                  class="magnifier-lens"
                  :style="{
                    backgroundImage: `url('${currentModelFrame.src}')`,
                    backgroundPosition: `${loupes.model.pctX}% ${loupes.model.pctY}%`,
                  }"
                >
                  <span class="lens-glint"></span>
                </div>
                <span class="magnifier-handle"></span>
              </div>
            </div>
          </article>
        </div>

        <!-- -----------------------------------------------------------------
             TILE 03 (BOTTOM LEFT): PRODUCT SEQUENCE CARD -> EXITS LEFT
             ----------------------------------------------------------------- -->
        <div data-exit-dir="left" class="tile-product-wrapper gsap-bento-card">
          <div
            class="shape-box shape-star hero-star-corner hero-star-reverse"
            style="--shape-bg: var(--accent-yellow)"
          >
            <span class="star-micro-text">6-VIEW<br />ANGLE</span>
          </div>

          <article
            class="card bento-tile tile-media-card"
            @mouseenter="(e) => handleLoupeEnter('product', e)"
            @mousemove="(e) => handleLoupeMove('product', e)"
            @mouseleave="() => handleLoupeLeave('product')"
          >
            <span class="frame-number-pill" aria-live="polite">
              {{ productFrameIdx + 1 }} / {{ productSequence.length }}
            </span>

            <div class="full-bleed-media product-viewport">
              <img
                :src="currentProductFrame.src"
                :alt="currentProductFrame.label"
                class="full-bleed-img"
              />

              <div
                v-if="loupes.product.active"
                class="magnifier-rig"
                aria-hidden="true"
                :style="{
                  left: `${loupes.product.x}px`,
                  top: `${loupes.product.y}px`,
                }"
              >
                <div
                  class="magnifier-lens"
                  :style="{
                    backgroundImage: `url('${currentProductFrame.src}')`,
                    backgroundPosition: `${loupes.product.pctX}% ${loupes.product.pctY}%`,
                  }"
                >
                  <span class="lens-glint"></span>
                </div>
                <span class="magnifier-handle"></span>
              </div>
            </div>
          </article>
        </div>

        <!-- -----------------------------------------------------------------
             TILE 04 (BOTTOM CENTER): LAB METRICS CARD -> EXITS RIGHT
             ----------------------------------------------------------------- -->
        <article
          data-exit-dir="right"
          class="card bento-tile tile-metrics gsap-bento-card"
        >
          <div class="simple-card-header">
            <span class="eyebrow text-secondary hide-xs">{{
              hero.status
            }}</span>
            <h2 class="font-display info-card-title">BUILT LIKE TANKS.</h2>
          </div>

          <div v-if="hero.metrics.length" class="metrics-list">
            <div
              v-for="(metric, idx) in hero.metrics"
              :key="idx"
              class="metric-row-box"
            >
              <div class="metric-primary-line">
                <span class="font-display metric-val">{{ metric.value }}</span>
                <span class="eyebrow metric-label">{{ metric.label }}</span>
              </div>
              <span v-if="metric.caption" class="metric-caption hide-xs">
                {{ metric.caption }}
              </span>
            </div>
          </div>
        </article>

        <!-- -----------------------------------------------------------------
             TILE 05 (BOTTOM RIGHT): OPTICAL MANIFESTO CARD -> EXITS RIGHT
             ----------------------------------------------------------------- -->
        <article
          data-exit-dir="right"
          class="card bento-tile tile-tags gsap-bento-card"
        >
          <div class="simple-card-header">
            <span class="eyebrow text-secondary hide-xs">OPTICAL SPEC</span>
            <h2 class="font-display info-card-title">ZERO MARKUP.</h2>
          </div>

          <div v-if="hero.tags.length" class="spec-tags-wrap">
            <span v-for="(tag, idx) in hero.tags" :key="idx" class="spec-chip">
              <span class="spec-dot" aria-hidden="true"></span>
              <span>{{ tag }}</span>
            </span>
          </div>
        </article>

        <!-- -----------------------------------------------------------------
             BOTTOM ROW: HALF-WIDTH CTAS (LEFT EXITS LEFT, RIGHT EXITS RIGHT)
             ----------------------------------------------------------------- -->
        <a
          data-exit-dir="left"
          :href="hero.primaryAction.href"
          class="btn-primary bento-cta-btn tile-cta-primary gsap-bento-card"
          @click.prevent="scrollToHref(hero.primaryAction.href)"
        >
          {{ hero.primaryAction.label }}
        </a>

        <a
          data-exit-dir="right"
          :href="hero.secondaryAction.href"
          class="btn-secondary bento-cta-btn tile-cta-secondary gsap-bento-card"
          @click.prevent="scrollToHref(hero.secondaryAction.href)"
        >
          {{ hero.secondaryAction.label }}
        </a>
      </div>
    </div>

    <!-- =====================================================================
         SECTION TRANSITION CRAWLER BANNER -> EXITS LEFT ON SCROLL
         ===================================================================== -->
    <div
      data-exit-dir="left"
      class="hero-crawler-band"
      aria-label="Debut 01 to 06 preview"
    >
      <div class="crawler-track">
        <div
          v-for="item in crawlerFrames"
          :key="`a-${item.num}`"
          class="crawler-unit"
        >
          <span class="crawler-num">{{ item.num }}</span>
          <img
            :src="item.src"
            :alt="`SUNPUNCH frame ${item.num}`"
            class="crawler-cutout-img"
          />
        </div>

        <div
          v-for="item in crawlerFrames"
          :key="`b-${item.num}`"
          class="crawler-unit"
          aria-hidden="true"
        >
          <span class="crawler-num">{{ item.num }}</span>
          <img :src="item.src" alt="" class="crawler-cutout-img" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: var(--space-2);
  padding-bottom: 0;
}

/* =========================================================================
   RESPONSIVE 12-COLUMN BENTO GRID
   ========================================================================= */
.bento-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.bento-tile {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  height: 100%;
  min-width: 0;
}

.tile-headline {
  grid-column: span 6;
  justify-content: space-between;
  padding: var(--space-5);
}

.tile-hero-glasses {
  grid-column: span 3;
}

.tile-model-wrapper {
  grid-column: span 3;
  position: relative;
  display: flex;
  min-width: 0;
}

.tile-product-wrapper {
  grid-column: span 3;
  position: relative;
  display: flex;
  min-width: 0;
}

.tile-metrics {
  grid-column: span 5;
  justify-content: space-between;
  padding: var(--space-4);
}

.tile-tags {
  grid-column: span 4;
  justify-content: space-between;
  padding: var(--space-4);
}

.tile-cta-primary,
.tile-cta-secondary {
  grid-column: span 6;
  width: 100%;
}

.bento-cta-btn {
  padding: var(--space-4) var(--space-5);
  font-size: var(--text-sm);
  text-align: center;
}

/* =========================================================================
   6 FLOATING SEAM STICKERS (Desktop Grid Intersections)
   ========================================================================= */
.seam-sticker {
  position: absolute;
  z-index: 20;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--color-surface);
  border: var(--border-heavy);
  box-shadow: var(--shadow-hard-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.seam-sticker-a {
  top: 47%;
  left: 24.5%;
  transform: translate(-50%, -50%) rotate(-12deg);
}

.seam-sticker-b {
  top: 47%;
  left: 75%;
  transform: translate(-50%, -50%) rotate(14deg);
}

.seam-sticker-c {
  top: 22%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-8deg);
}

.seam-sticker-d {
  top: 68%;
  left: 66.6%;
  transform: translate(-50%, -50%) rotate(10deg);
}

.seam-sticker-e {
  top: 89%;
  left: 33%;
  transform: translate(-50%, -50%) rotate(-10deg);
}

.seam-sticker-f {
  top: 89%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(8deg);
}

/* =========================================================================
   TABLET & MOBILE BREAKPOINTS
   ========================================================================= */
@media (max-width: 1024px) {
  .seam-sticker {
    display: none;
  }

  .bento-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 12px;
  }

  .tile-headline {
    grid-column: span 8;
    padding: var(--space-4);
  }

  .tile-hero-glasses {
    grid-column: span 4;
  }

  .tile-model-wrapper,
  .tile-product-wrapper {
    grid-column: span 6;
  }

  .tile-metrics,
  .tile-tags {
    grid-column: span 6;
    padding: var(--space-3);
  }

  .tile-cta-primary,
  .tile-cta-secondary {
    grid-column: span 6;
  }
}

@media (max-width: 767px) {
  .tile-headline {
    grid-column: span 9;
    padding: var(--space-3);
    gap: var(--space-2);
  }

  .tile-hero-glasses {
    grid-column: span 3;
  }
}

@media (max-width: 540px) {
  .bento-grid {
    gap: 10px;
  }

  .tile-metrics,
  .tile-tags {
    padding: 10px;
    gap: 8px;
  }

  .bento-cta-btn {
    padding: var(--space-3) var(--space-2);
    font-size: 0.7rem;
  }
}

@media (max-width: 424px) {
  .hide-xs {
    display: none !important;
  }

  .bento-grid {
    gap: 8px;
  }

  .tile-headline {
    grid-column: span 12;
    padding: 10px 12px;
    gap: 6px;
  }

  .tile-hero-glasses {
    grid-column: span 12;
  }

  .hero-main-title {
    font-size: 1.32rem;
    line-height: 1.06;
  }

  .title-accent-block {
    padding: 1px 6px;
    border-width: 2px;
  }

  .tile-metrics,
  .tile-tags {
    padding: 8px;
    gap: 6px;
  }

  .info-card-title {
    font-size: 0.85rem;
  }

  .metric-row-box {
    padding: 4px 6px;
  }

  .metric-val {
    font-size: 0.78rem;
  }

  .metric-label {
    font-size: 0.56rem;
  }

  .spec-tags-wrap .spec-chip:nth-child(n + 4) {
    display: none;
  }

  .spec-chip {
    padding: 4px 6px;
    font-size: 0.58rem;
    gap: 5px;
  }

  .spec-dot {
    width: 6px;
    height: 6px;
  }

  .bento-cta-btn {
    padding: 10px 6px;
    font-size: 0.64rem;
    letter-spacing: 0.02em;
  }
}

/* =========================================================================
   TILE 01: HEADLINE
   ========================================================================= */
.tile-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.headline-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.hero-main-title {
  margin: 0;
  font-size: clamp(1.55rem, 2.8vw, 2.55rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  line-height: 1.04;
}

.title-accent-block {
  display: inline-block;
  margin-top: 2px;
  padding: 1px var(--space-2);
  background-color: var(--accent-lime);
  border: var(--border-heavy);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-hard-sm);
}

.hero-subtitle {
  margin: 0;
  font-size: clamp(0.85rem, 1.25vw, 0.98rem);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.3;
}

.hero-desc {
  margin: 0;
  line-height: 1.38;
}

@media (max-width: 640px) {
  .hero-desc {
    display: none;
  }
}

/* =========================================================================
   MEDIA CARDS + COMPACT TOP-RIGHT ROTATING STARS + MAGNIFYING GLASS LOUPE
   ========================================================================= */
@keyframes starSpinSlow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.hero-star-corner {
  position: absolute;
  top: -8px;
  right: -6px;
  width: 44px;
  padding: 6px;
  z-index: 15;
  pointer-events: none;
}

.hero-star-corner::before,
.hero-star-corner::after {
  animation: starSpinSlow 24s linear infinite;
}

.hero-star-reverse::before,
.hero-star-reverse::after {
  animation: starSpinSlow 28s linear infinite reverse;
}

.star-micro-text {
  position: relative;
  z-index: 1;
  font-size: 0.42rem;
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: 0.01em;
}

@media (max-width: 540px) {
  .hero-star-corner {
    width: 38px;
    padding: 4px;
    top: -6px;
    right: -4px;
  }
  .star-micro-text {
    font-size: 0.36rem;
  }
}

.tile-media-card {
  width: 100%;
  padding: 0;
  gap: 0;
  overflow: hidden;
  cursor: zoom-in;
}

.frame-number-pill {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 5;
  padding: 2px 7px;
  border-radius: var(--radius-xs);
  background-color: var(--color-surface);
  border: var(--border-thin);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.65rem;
  font-weight: 800;
  color: var(--color-text);
  pointer-events: none;
}

.full-bleed-media {
  position: relative;
  width: 100%;
  height: 100%;
  border: none;
  overflow: hidden;
}

.hero-glasses-viewport {
  min-height: 240px;
}

.model-viewport {
  min-height: 260px;
}

.product-viewport {
  min-height: 210px;
}

@media (max-width: 1024px) {
  .hero-glasses-viewport {
    min-height: 185px;
  }
  .model-viewport,
  .product-viewport {
    min-height: 205px;
  }
}

@media (max-width: 767px) {
  .hero-glasses-viewport {
    min-height: 145px;
  }
}

@media (max-width: 540px) {
  .model-viewport,
  .product-viewport {
    min-height: 165px;
  }
}

@media (max-width: 424px) {
  .hero-glasses-viewport {
    min-height: 120px;
  }
  .model-viewport,
  .product-viewport {
    min-height: 140px;
  }
}

.full-bleed-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: none;
  display: block;
}

/* =========================================================================
   TACTILE POP-MAXIMALIST MAGNIFYING GLASS LOUPE (HOVER ZOOM)
   ========================================================================= */
@keyframes loupePopIn {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.65);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

.magnifier-rig {
  position: absolute;
  z-index: 25;
  width: 106px;
  height: 106px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: loupePopIn 160ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.magnifier-lens {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: var(--color-surface);
  background-repeat: no-repeat;
  background-size: 240%;
  border: var(--border-heavy);
  box-shadow: var(--shadow-hard-sm);
  overflow: hidden;
  z-index: 2;
}

.lens-glint {
  position: absolute;
  top: 10px;
  left: 14px;
  width: 22px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
  transform: rotate(-32deg);
  pointer-events: none;
}

.magnifier-handle {
  position: absolute;
  bottom: -18px;
  right: -14px;
  width: 34px;
  height: 11px;
  background-color: var(--accent-lime);
  border: var(--border-heavy);
  border-radius: var(--radius-pill);
  box-shadow: 2px 2px 0px var(--color-border);
  transform: rotate(45deg);
  transform-origin: left center;
  z-index: 1;
}

/* =========================================================================
   TILES 04 & 05: LAB METRICS & OPTICAL MANIFESTO
   ========================================================================= */
.simple-card-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.info-card-title {
  margin: 0;
  font-size: clamp(0.95rem, 1.4vw, 1.25rem);
  line-height: 1.08;
}

.metrics-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-row-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 6px 9px;
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-sm);
}

.metric-primary-line {
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
}

.metric-val {
  font-size: clamp(0.82rem, 1.1vw, 1rem);
  white-space: nowrap;
  color: var(--color-text);
}

.metric-label {
  font-size: 0.62rem;
  color: var(--color-text);
}

.metric-caption {
  font-size: 0.65rem;
  color: var(--color-text-secondary);
  text-align: right;
}

@media (max-width: 768px) {
  .metric-row-box {
    flex-direction: column;
    align-items: flex-start;
    gap: 1px;
    padding: 5px 8px;
  }
  .metric-caption {
    text-align: left;
    font-size: 0.6rem;
  }
}

.spec-tags-wrap {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.spec-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-xs);
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--color-text);
  line-height: 1.2;
}

.spec-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--accent-lime);
  border: 1.5px solid var(--color-border);
  flex-shrink: 0;
}

/* =========================================================================
   SECTION TRANSITION CRAWLER BANNER: SUBTLE NUMBERS + PROMINENT GLASSES
   ========================================================================= */
@keyframes eyewearCrawler {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.hero-crawler-band {
  margin-top: var(--space-8);
  width: 100%;
  border-top: var(--border-heavy);
  border-bottom: var(--border-heavy);
  padding-block: var(--space-3);
  overflow: hidden;
  user-select: none;
}

.crawler-track {
  display: flex;
  align-items: center;
  width: max-content;
  animation: eyewearCrawler 22s linear infinite;
}

.hero-crawler-band:hover .crawler-track {
  animation-play-state: paused;
}

.crawler-unit {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding-inline: var(--space-6);
}

.crawler-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: rgba(14, 14, 17, 0.6);
  align-self: flex-start;
  margin-top: 4px;
}

.crawler-cutout-img {
  width: 128px;
  height: 60px;
  object-fit: contain;
  display: block;
}

@media (max-width: 540px) {
  .hero-crawler-band {
    margin-top: var(--space-6);
    padding-block: var(--space-2);
  }
  .crawler-unit {
    gap: 6px;
    padding-inline: var(--space-4);
  }
  .crawler-num {
    font-size: 0.65rem;
  }
  .crawler-cutout-img {
    width: 104px;
    height: 48px;
  }
}
</style>
