<!-- components/movements/design-03/Section01.vue -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useShowcaseStore } from "~/stores/useShowcaseStore";
import type { UniversalItem, UniversalSectionBlock } from "~/types/schema";

gsap.registerPlugin(ScrollTrigger);

const store = useShowcaseStore();
const sectionRootRef = ref<HTMLElement | null>(null);
let gsapCtx: gsap.Context | null = null;

// Hydrate directly from store.activeSections.section01 using schema types
const section = computed<UniversalSectionBlock>(() => {
  const sections = store.activeSections as Record<string, any> | undefined;
  return (
    (sections?.section01 as UniversalSectionBlock) ?? {
      id: "collection",
      sectionNumber: "01",
      eyebrow: "LIMITED RUN // DROP 01",
      title: "THE CORE LINEUP.",
      titleItalic: "06 CUSTOM SHAPES.",
      subtitle:
        "Hand-milled Italian cellulose acetate, zero-distortion polycarbonate lenses, and flat $60–$85 pricing.",
      items: [],
    }
  );
});

const items = computed<UniversalItem[]>(() => section.value.items ?? []);

// =========================================================================
// HEADER PORTRAIT STOP-MOTION SEQUENCE (4-Frame Model Reel + Hover Pause)
// =========================================================================
const headerPortraitSequence = [
  "/images/design03/model2-a.webp",
  "/images/design03/model2-b.webp",
  "/images/design03/model2-c.webp",
  "/images/design03/model2-d.webp",
];

const portraitFrameIdx = ref(0);
const isPortraitHovered = ref(false);

const currentHeaderPortraitSrc = computed<string>(() => {
  const heroImg = section.value.heroImage;
  const fallback =
    typeof heroImg === "string" && heroImg
      ? heroImg
      : heroImg && typeof heroImg === "object" && heroImg.src
        ? heroImg.src
        : "/images/design03/model1-a.webp";

  return (
    headerPortraitSequence[
      portraitFrameIdx.value % headerPortraitSequence.length
    ] ?? fallback
  );
});

// Active item selection state (defaults to first item)
const activeIndex = ref(0);
const activeItem = computed<UniversalItem | undefined>(() => {
  return items.value[activeIndex.value] ?? items.value[0];
});

// Reset active index if mode switches (Live <-> Educational)
watch(items, () => {
  activeIndex.value = 0;
  frameIdx.value = 0;
});

// =========================================================================
// ROTATING PRICE SHAPE CONFIG (Cycles shapes & brand accent colors)
// =========================================================================
const priceShapePresets = [
  {
    shapeClass: "shape-star",
    bg: "var(--accent-pink)",
    color: "#ffffff",
  },
  {
    shapeClass: "shape-circle",
    bg: "var(--accent-blue)",
    color: "#ffffff",
  },
  {
    shapeClass: "shape-triangle",
    bg: "var(--accent-yellow)",
    color: "var(--color-text)",
  },
  {
    shapeClass: "shape-square",
    bg: "var(--accent-orange)",
    color: "#ffffff",
  },
  {
    shapeClass: "shape-star",
    bg: "var(--accent-lime)",
    color: "var(--color-text)",
  },
  {
    shapeClass: "shape-circle",
    bg: "var(--accent-pink)",
    color: "#ffffff",
  },
];

const getPriceBadgePreset = (index: number) => {
  return (
    priceShapePresets[index % priceShapePresets.length] ?? priceShapePresets[0]!
  );
};

const activePricePreset = computed(() =>
  getPriceBadgePreset(activeIndex.value),
);

// =========================================================================
// STOP-MOTION SEQUENCE LOGIC (Per-Item 4-Angle Cycle + Hover Pause)
// =========================================================================
const baseSequencePool = [
  "/images/design03/lens1-a.webp",
  "/images/design03/lens1-b.webp",
  "/images/design03/lens1-c.webp",
  "/images/design03/lens1-d.webp",
  "/images/design03/lens2-a.webp",
  "/images/design03/lens2-b.webp",
];

const getItemPrimarySrc = (item?: UniversalItem): string => {
  if (!item?.media) return "/images/design03/lens1-a.webp";
  return typeof item.media === "string" ? item.media : item.media.src;
};

const getItemMediaAlt = (item?: UniversalItem): string => {
  if (!item?.media) return item?.title ?? "SUNPUNCH frame";
  return typeof item.media === "string"
    ? (item.title ?? "SUNPUNCH frame")
    : (item.media.alt ?? item.title ?? "SUNPUNCH frame");
};

const getItemMediaCaption = (item?: UniversalItem): string => {
  if (!item?.media || typeof item.media === "string") return "";
  return item.media.caption ?? "";
};

// Build a 4-frame stop-motion reel anchored on the active item's primary image
const activeSequence = computed<string[]>(() => {
  const lead = getItemPrimarySrc(activeItem.value);
  const others = baseSequencePool.filter((src) => src !== lead).slice(0, 3);
  return [lead, ...others];
});

const frameIdx = ref(0);
const isStageHovered = ref(false);
const isModalOpen = ref(false);
const addedFeedbackId = ref<string | null>(null);
let sequenceTimer: ReturnType<typeof setInterval> | null = null;
let portraitTimer: ReturnType<typeof setInterval> | null = null;

const currentStageSrc = computed<string>(() => {
  return (
    activeSequence.value[frameIdx.value % activeSequence.value.length] ??
    getItemPrimarySrc(activeItem.value)
  );
});

const startSequences = () => {
  if (sequenceTimer) clearInterval(sequenceTimer);
  if (portraitTimer) clearInterval(portraitTimer);

  sequenceTimer = setInterval(() => {
    if (!isStageHovered.value && !isModalOpen.value) {
      frameIdx.value = (frameIdx.value + 1) % activeSequence.value.length;
    }
  }, 650);

  portraitTimer = setInterval(() => {
    if (!isPortraitHovered.value && !isModalOpen.value) {
      portraitFrameIdx.value =
        (portraitFrameIdx.value + 1) % headerPortraitSequence.length;
    }
  }, 720);
};

const selectItem = (index: number) => {
  activeIndex.value = index;
  frameIdx.value = 0;
};

const stepActiveItem = (delta: number) => {
  const total = items.value.length;
  if (!total) return;
  activeIndex.value = (activeIndex.value + delta + total) % total;
  frameIdx.value = 0;
};

const openLightbox = () => {
  isModalOpen.value = true;
};

const closeLightbox = () => {
  isModalOpen.value = false;
};

const stepModalFrame = (delta: number) => {
  const len = activeSequence.value.length;
  frameIdx.value = (frameIdx.value + delta + len) % len;
};

const handleActionClick = (item?: UniversalItem) => {
  const href =
    item?.link?.href ?? section.value.primaryAction?.href ?? "#checkout";
  addedFeedbackId.value = item?.id ?? "selected";
  setTimeout(() => {
    addedFeedbackId.value = null;
  }, 1400);

  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
};

const handleKeydown = (e: KeyboardEvent) => {
  if (!isModalOpen.value) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") stepModalFrame(1);
  if (e.key === "ArrowLeft") stepModalFrame(-1);
};

watch(isModalOpen, (open) => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = open ? "hidden" : "";
  }
});

onMounted(() => {
  startSequences();
  window.addEventListener("keydown", handleKeydown);

  if (sectionRootRef.value) {
    gsapCtx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>(".gsap-s1-reveal");

      // Each tile rises slowly from a slightly different askew angle & offset
      tiles.forEach((tile, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        const startTilt = dir * (2.4 + (idx % 3) * 1.1);
        const startX = dir * (14 + (idx % 3) * 8);
        const startY = 44 + (idx % 4) * 12;

        gsap.fromTo(
          tile,
          {
            y: startY,
            x: startX,
            rotation: startTilt,
            opacity: 0,
          },
          {
            y: 0,
            x: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.85,
            delay: idx * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRootRef.value,
              start: "top 82%",
              once: true,
            },
          },
        );
      });

      gsap.from(".gsap-s1-sticker", {
        scale: 0,
        rotation: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        delay: 0.35,
        ease: "back.out(1.8)",
        scrollTrigger: {
          trigger: sectionRootRef.value,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRootRef.value);
  }
});

onBeforeUnmount(() => {
  if (sequenceTimer) clearInterval(sequenceTimer);
  if (portraitTimer) clearInterval(portraitTimer);
  window.removeEventListener("keydown", handleKeydown);
  if (gsapCtx) gsapCtx.revert();
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>

<template>
  <section :id="section.id" ref="sectionRootRef" class="section-01-wrap">
    <div class="container">
      <!-- ===================================================================
           SEPARATE BENTO HEADER ROW:
           Card 1 (Left): Core Lineup Copy & Metrics
           Card 2 (Right): Stop-Motion Editorial Face Portrait Tile
           =================================================================== -->
      <div class="header-bento-row">
        <header class="card header-main-card gsap-s1-reveal">
          <div class="header-eyebrow-row">
            <span class="eyebrow text-secondary">
              {{ section.sectionNumber }} // {{ section.eyebrow }}
            </span>
            <span v-if="section.badge" class="badge bg-lime">
              {{ section.badge }}
            </span>
          </div>

          <h2 class="font-display section-title">
            {{ section.title }}
            <span v-if="section.titleItalic" class="title-lime-pill">
              {{ section.titleItalic }}
            </span>
          </h2>

          <p v-if="section.subtitle" class="text-sm text-secondary section-sub">
            {{ section.subtitle }}
          </p>

          <!-- Compact Section Metrics -->
          <div v-if="section.metrics?.length" class="header-metrics-strip">
            <div
              v-for="(metric, idx) in section.metrics"
              :key="idx"
              class="header-metric-box"
            >
              <span class="font-display text-base">{{ metric.value }}</span>
              <span class="eyebrow micro-label">{{ metric.label }}</span>
            </div>
          </div>
        </header>

        <!-- Standalone Stop-Motion Editorial Portrait Tile -->
        <aside
          class="card header-portrait-card gsap-s1-reveal"
          @mouseenter="isPortraitHovered = true"
          @mouseleave="isPortraitHovered = false"
        >
          <span class="portrait-frame-pill" aria-live="polite">
            {{ portraitFrameIdx + 1 }} / {{ headerPortraitSequence.length }}
          </span>
          <span class="portrait-tag">VENICE // FIT</span>
          <img
            :src="currentHeaderPortraitSrc"
            alt="Close-up editorial fit wearing SUNPUNCH sunglasses"
            class="header-portrait-img"
          />
        </aside>
      </div>

      <!-- ===================================================================
           MASTER-DETAIL BENTO SPLIT + DIE-CUT SEAM STICKERS
           =================================================================== -->
      <div v-if="items.length" class="master-detail-bento">
        <!-- Floating Seam Stickers (Desktop Bento Intersections) -->
        <div
          class="s1-seam-sticker s1-sticker-a gsap-s1-sticker"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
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
          class="s1-seam-sticker s1-sticker-b gsap-s1-sticker"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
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
          class="s1-seam-sticker s1-sticker-c gsap-s1-sticker"
          aria-hidden="true"
        >
          <svg viewBox="0 0 28 14" width="21" height="11" fill="none">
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
          class="s1-seam-sticker s1-sticker-d gsap-s1-sticker"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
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
          class="s1-seam-sticker s1-sticker-e gsap-s1-sticker"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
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

        <!-- -----------------------------------------------------------------
             LEFT / BOTTOM: 6 COMPACT SELECTOR CARDS
             ----------------------------------------------------------------- -->
        <div
          class="options-bento-grid"
          role="listbox"
          :aria-label="section.label || 'Select item'"
        >
          <button
            v-for="(item, idx) in items"
            :key="item.id ?? idx"
            type="button"
            role="option"
            :aria-selected="idx === activeIndex"
            :class="[
              'card',
              'option-bento-card',
              'gsap-s1-reveal',
              { 'is-selected': idx === activeIndex },
            ]"
            @click="selectItem(idx)"
          >
            <div class="option-card-top">
              <span class="option-index-tag">0{{ idx + 1 }}</span>

              <!-- 50% Larger Rotating Geometric Shape Price Tag -->
              <div
                v-if="item.price !== undefined"
                :class="[
                  'shape-box',
                  'price-shape-mini',
                  getPriceBadgePreset(idx).shapeClass,
                  idx % 2 === 1 ? 'is-reverse' : '',
                ]"
                :style="{
                  '--shape-bg': getPriceBadgePreset(idx).bg,
                  color: getPriceBadgePreset(idx).color,
                }"
              >
                <span class="font-display price-shape-text">
                  ${{ item.price }}
                </span>
              </div>

              <span v-else-if="item.badge" class="option-mini-badge">
                {{ item.badge }}
              </span>
            </div>

            <!-- Colorless thumbnail container -->
            <div class="option-thumb-well">
              <img
                :src="getItemPrimarySrc(item)"
                :alt="getItemMediaAlt(item)"
                class="option-thumb-img"
              />
            </div>

            <div class="option-card-footer">
              <span class="font-display option-title">{{ item.title }}</span>
              <span class="option-state-dot">
                {{ idx === activeIndex ? "ACTIVE" : "VIEW ↗" }}
              </span>
            </div>
          </button>
        </div>

        <!-- -----------------------------------------------------------------
             RIGHT / TOP: ACTIVE ITEM SHOWCASE STAGE
             ----------------------------------------------------------------- -->
        <div v-if="activeItem" class="active-stage-wrapper gsap-s1-reveal">
          <article class="card active-stage-card">
            <!-- Top Meta Strip + Blocked Stepper Arrows + Rotating Price Tag -->
            <div class="stage-top-strip">
              <div class="stage-badges">
                <span class="badge bg-yellow">
                  {{ activeItem.eyebrow || `0${activeIndex + 1}` }}
                </span>
                <span v-if="activeItem.badge" class="badge bg-lime">
                  {{ activeItem.badge }}
                </span>
                <span v-if="activeItem.status" class="eyebrow text-secondary">
                  {{ activeItem.status }}
                </span>
              </div>

              <div class="stage-top-controls">
                <!-- Blocked Carbon-Ink Left / Right Option Switcher Arrows -->
                <div
                  class="stage-nav-arrows"
                  role="group"
                  aria-label="Cycle through frames"
                >
                  <button
                    type="button"
                    class="stage-arrow-btn"
                    aria-label="Previous option"
                    title="Previous option"
                    @click="stepActiveItem(-1)"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      width="16"
                      height="16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12.5 4.5L7 10L12.5 15.5"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    class="stage-arrow-btn"
                    aria-label="Next option"
                    title="Next option"
                    @click="stepActiveItem(1)"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      width="16"
                      height="16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M7.5 4.5L13 10L7.5 15.5"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <!-- 50% Larger Rotating Geometric Price Stamp on Active Stage -->
                <div
                  v-if="activeItem.price !== undefined"
                  :class="[
                    'shape-box',
                    'price-shape-stage',
                    activePricePreset.shapeClass,
                  ]"
                  :style="{
                    '--shape-bg': activePricePreset.bg,
                    color: activePricePreset.color,
                  }"
                >
                  <span class="font-display price-shape-stage-text">
                    ${{ activeItem.price }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Accent-Lime Stop-Motion Viewport (Hover = Pause, Click = Modal) -->
            <div
              class="stage-media-box"
              role="button"
              tabindex="0"
              :aria-label="`Expand ${activeItem.title} image preview`"
              @mouseenter="isStageHovered = true"
              @mouseleave="isStageHovered = false"
              @click="openLightbox"
              @keydown.enter.prevent="openLightbox"
              @keydown.space.prevent="openLightbox"
            >
              <!-- Frame Counter + Orange Pill EXPAND Control -->
              <div class="stage-hud-top">
                <span class="hud-pill">
                  {{ frameIdx + 1 }} / {{ activeSequence.length }}
                  {{ isStageHovered ? "· PAUSED" : "" }}
                </span>

                <span class="hud-expand-pill">⤢ EXPAND</span>
              </div>

              <img
                :src="currentStageSrc"
                :alt="getItemMediaAlt(activeItem)"
                class="stage-main-img"
              />

              <div
                v-if="getItemMediaCaption(activeItem)"
                class="stage-hud-bottom"
              >
                <span class="hud-pill">{{
                  getItemMediaCaption(activeItem)
                }}</span>
              </div>
            </div>

            <!-- Active Item Title, Copy & Optical Specs -->
            <div class="stage-body">
              <div class="stage-title-block">
                <h3 class="font-display text-2xl stage-item-title">
                  {{ activeItem.title }}
                </h3>
                <p v-if="activeItem.subtitle" class="text-sm stage-item-sub">
                  {{ activeItem.subtitle }}
                </p>
              </div>

              <p
                v-if="activeItem.description"
                class="text-sm text-secondary stage-desc"
              >
                {{ activeItem.description }}
              </p>

              <!-- Feature Bullets -->
              <div
                v-if="activeItem.features?.length"
                class="stage-features-row"
              >
                <span
                  v-for="(feat, fIdx) in activeItem.features"
                  :key="fIdx"
                  class="feature-chip"
                >
                  <span class="lime-dot" aria-hidden="true"></span>
                  <span>{{ feat }}</span>
                </span>
              </div>

              <!-- Metadata Spec Grid (Dimensions, Fit, Lens, SKU) -->
              <div v-if="activeItem.metadata" class="stage-meta-grid">
                <div
                  v-for="(val, key) in activeItem.metadata"
                  v-show="key !== 'accentBg'"
                  :key="String(key)"
                  class="meta-cell"
                >
                  <span class="meta-key">{{ key }}</span>
                  <span class="meta-val">{{ val }}</span>
                </div>
              </div>

              <!-- Primary Action Row -->
              <div class="stage-actions">
                <button
                  type="button"
                  class="btn-primary stage-cta-btn"
                  @click="handleActionClick(activeItem)"
                >
                  {{
                    addedFeedbackId === activeItem.id
                      ? "✓ ADDED TO BAG"
                      : activeItem.link?.label ||
                        section.primaryAction?.label ||
                        "ADD TO BAG"
                  }}
                </button>

                <button
                  type="button"
                  class="btn-secondary stage-zoom-btn"
                  @click="openLightbox"
                >
                  INSPECT ⤢
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- =====================================================================
         EXPANDED LIGHTBOX MODAL (Click image to inspect larger)
         ===================================================================== -->
    <Teleport to="body">
      <Transition name="modal-pop">
        <div
          v-if="isModalOpen && activeItem"
          class="lightbox-backdrop sunpunch-landing-root"
          role="dialog"
          aria-modal="true"
          :aria-label="`${activeItem.title} expanded view`"
          @click.self="closeLightbox"
        >
          <div class="card lightbox-card">
            <div class="lightbox-header">
              <div class="lightbox-title-group">
                <span class="badge bg-lime">
                  ANGLE {{ frameIdx + 1 }} / {{ activeSequence.length }}
                </span>
                <h3 class="font-display text-xl" style="margin: 0">
                  {{ activeItem.title }}
                </h3>
              </div>

              <button
                type="button"
                class="lightbox-close-btn"
                aria-label="Close expanded view"
                @click="closeLightbox"
              >
                ✕
              </button>
            </div>

            <!-- Colorless Modal Viewport -->
            <div class="lightbox-viewport">
              <img
                :src="currentStageSrc"
                :alt="getItemMediaAlt(activeItem)"
                class="lightbox-img"
              />
            </div>

            <div class="lightbox-footer">
              <div class="lightbox-stepper">
                <button
                  type="button"
                  class="btn-secondary step-pill-btn"
                  @click="stepModalFrame(-1)"
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  class="btn-secondary step-pill-btn"
                  @click="stepModalFrame(1)"
                >
                  NEXT →
                </button>
              </div>

              <button
                type="button"
                class="btn-primary step-pill-btn"
                @click="
                  closeLightbox();
                  handleActionClick(activeItem);
                "
              >
                {{ activeItem.link?.label || "ADD TO BAG" }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.section-01-wrap {
  padding-block: var(--space-10) var(--space-16);
}

/* =========================================================================
   50% LARGER ROTATING GEOMETRIC PRICE TAGS (Shape spins, text stays level)
   ========================================================================= */
@keyframes shapeSpinCw {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes shapeSpinCcw {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
}

/* Mini rotating shape on the 6 selector cards: 56px -> 84px (+50%) */
.price-shape-mini {
  width: 84px;
  height: 84px;
  padding: 8px;
  flex-shrink: 0;
  box-shadow: 3px 3px 0px var(--color-border);
  animation: shapeSpinCw 18s linear infinite;
}

.price-shape-mini.shape-triangle,
.price-shape-mini.shape-star {
  box-shadow: none;
  filter: drop-shadow(3px 3px 0px var(--color-border));
}

.price-shape-mini.shape-triangle {
  width: 96px;
  height: 96px;
  padding: 30px 8px 6px;
}

.price-shape-mini.is-reverse {
  animation-name: shapeSpinCcw;
}

.price-shape-text {
  position: relative;
  z-index: 1;
  display: inline-block;
  font-size: 1.05rem;
  font-weight: 800;
  line-height: 1;
  animation: shapeSpinCcw 18s linear infinite;
}

.price-shape-mini.is-reverse .price-shape-text {
  animation-name: shapeSpinCw;
}

/* Active Stage rotating shape: 80px -> 120px (+50%) */
.price-shape-stage {
  width: 120px;
  height: 120px;
  padding: 12px;
  flex-shrink: 0;
  animation: shapeSpinCw 22s linear infinite;
}

.price-shape-stage.shape-triangle,
.price-shape-stage.shape-star {
  box-shadow: none;
  filter: drop-shadow(4px 4px 0px var(--color-border));
}

.price-shape-stage.shape-triangle {
  width: 135px;
  height: 135px;
  padding: 42px 12px 8px;
}

.price-shape-stage-text {
  position: relative;
  z-index: 1;
  display: inline-block;
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1;
  animation: shapeSpinCcw 22s linear infinite;
}

@media (max-width: 600px) {
  .price-shape-mini {
    width: 68px;
    height: 68px;
  }
  .price-shape-mini.shape-triangle {
    width: 78px;
    height: 78px;
    padding: 24px 6px 4px;
  }
  .price-shape-text {
    font-size: 0.9rem;
  }
  .price-shape-stage {
    width: 96px;
    height: 96px;
  }
  .price-shape-stage.shape-triangle {
    width: 108px;
    height: 108px;
    padding: 34px 8px 6px;
  }
  .price-shape-stage-text {
    font-size: 1.2rem;
  }
}

/* =========================================================================
   SEPARATE BENTO HEADER ROW (Text Card + Stop-Motion Portrait Bento Card)
   ========================================================================= */
.header-bento-row {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--space-5);
  align-items: stretch;
  margin-bottom: var(--space-6);
}

.header-main-card {
  grid-column: span 8;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6);
}

.header-eyebrow-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.section-title {
  margin: 0;
  font-size: clamp(1.55rem, 2.9vw, 2.45rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.title-lime-pill {
  display: inline-block;
  padding: 1px var(--space-2);
  background-color: var(--accent-lime);
  border: var(--border-heavy);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-hard-sm);
}

.section-sub {
  margin: 0;
  max-width: 62ch;
}

.header-metrics-strip {
  display: flex;
  align-items: stretch;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.header-metric-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: var(--space-2) var(--space-4);
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-md);
}

.micro-label {
  font-size: 0.6rem;
  color: var(--color-text-secondary);
}

/* Standalone Stop-Motion Editorial Portrait Bento Card */
.header-portrait-card {
  grid-column: span 4;
  padding: 0;
  min-height: 210px;
  overflow: hidden;
  background-color: var(--color-surface);
  cursor: pointer;
}

.portrait-frame-pill {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 3;
  padding: 2px 8px;
  border-radius: var(--radius-xs);
  background-color: var(--color-surface);
  border: var(--border-thin);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.65rem;
  font-weight: 800;
  color: var(--color-text);
  pointer-events: none;
}

.portrait-tag {
  position: absolute;
  bottom: 12px;
  left: 12px;
  z-index: 3;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  background-color: var(--accent-lime);
  border: var(--border-thin);
  box-shadow: var(--shadow-hard-sm);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.65rem;
  font-weight: 800;
  color: var(--color-text);
  pointer-events: none;
}

.header-portrait-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
}

@media (max-width: 900px) {
  .header-bento-row {
    gap: var(--space-4);
    margin-bottom: var(--space-5);
  }
  .header-main-card {
    grid-column: span 7;
    padding: var(--space-5);
  }
  .header-portrait-card {
    grid-column: span 5;
    min-height: 185px;
  }
}

@media (max-width: 640px) {
  .header-bento-row {
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
  .header-main-card,
  .header-portrait-card {
    grid-column: span 1;
  }
  .header-main-card {
    padding: var(--space-4);
    gap: var(--space-3);
  }
  .header-portrait-card {
    height: 175px;
    min-height: 175px;
  }
}

/* =========================================================================
   MASTER-DETAIL BENTO SPLIT + DIE-CUT SEAM STICKERS
   ========================================================================= */
.master-detail-bento {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--space-6);
  align-items: stretch;
}

.s1-seam-sticker {
  position: absolute;
  z-index: 18;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: var(--color-surface);
  border: var(--border-heavy);
  box-shadow: var(--shadow-hard-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.s1-sticker-a {
  top: 22%;
  left: 41.6%;
  transform: translate(-50%, -50%) rotate(-12deg);
}

.s1-sticker-b {
  top: 52%;
  left: 41.6%;
  transform: translate(-50%, -50%) rotate(14deg);
}

.s1-sticker-c {
  top: 81%;
  left: 41.6%;
  transform: translate(-50%, -50%) rotate(-8deg);
}

.s1-sticker-d {
  top: 33.3%;
  left: 20.5%;
  transform: translate(-50%, -50%) rotate(10deg);
}

.s1-sticker-e {
  top: 66.6%;
  left: 20.5%;
  transform: translate(-50%, -50%) rotate(-10deg);
}

.options-bento-grid {
  grid-column: span 5;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.active-stage-wrapper {
  grid-column: span 7;
  position: relative;
  display: flex;
  min-width: 0;
}

.active-stage-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-5);
  padding: var(--space-6);
}

@media (max-width: 1024px) {
  .s1-seam-sticker {
    display: none;
  }

  .master-detail-bento {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }

  .active-stage-wrapper {
    grid-column: span 1;
    order: 1;
  }

  .active-stage-card {
    padding: var(--space-5);
    gap: var(--space-4);
  }

  .options-bento-grid {
    grid-column: span 1;
    order: 2;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-3);
  }
}

@media (max-width: 600px) {
  .options-bento-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-3);
  }

  .active-stage-card {
    padding: var(--space-4);
  }
}

/* =========================================================================
   LEFT / BOTTOM: 6 COMPACT SELECTOR CARDS
   ========================================================================= */
.option-bento-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4);
  text-align: left;
  cursor: pointer;
  background-color: var(--color-surface);
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    background-color var(--transition-fast);
}

.option-bento-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-hard-lg);
}

.option-bento-card.is-selected {
  background-color: var(--accent-lime);
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-hard-lg);
}

.option-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.option-index-tag {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.7rem;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: var(--radius-xs);
  background-color: var(--color-bg);
  border: var(--border-thin);
}

.option-mini-badge {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* Colorless image container with scaled-up eyewear */
.option-thumb-well {
  position: relative;
  width: 100%;
  height: 88px;
  background-color: var(--color-surface);
  border-radius: var(--radius-sm);
  border: var(--border-thin);
  overflow: hidden;
}

.option-thumb-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 2px;
  transform: scale(1.18);
  transform-origin: center;
  display: block;
}

.option-card-footer {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}

.option-title {
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.15;
}

.option-state-dot {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.62rem;
  font-weight: 800;
  white-space: nowrap;
}

/* =========================================================================
   RIGHT / TOP: ACTIVE STAGE SHOWCASE
   ========================================================================= */
.stage-top-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.stage-badges {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.stage-top-controls {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-left: auto;
}

/* Blocked Carbon-Ink Option Stepper Arrows */
.stage-nav-arrows {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.stage-arrow-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: var(--color-border);
  color: #ffffff;
  border: var(--border-heavy);
  box-shadow: var(--shadow-hard-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.stage-arrow-btn:hover {
  background-color: var(--accent-lime);
  color: var(--color-text);
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-hard);
}

.stage-arrow-btn:active {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0px var(--color-border);
}

@media (max-width: 600px) {
  .stage-arrow-btn {
    width: 36px;
    height: 36px;
  }
}

/* Accent-Lime Stop-Motion Viewport */
.stage-media-box {
  position: relative;
  width: 100%;
  height: 290px;
  background-color: var(--color-surface);
  border: var(--border-heavy);
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: zoom-in;
}

@media (max-width: 600px) {
  .stage-media-box {
    height: 220px;
  }
}

.stage-main-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: var(--space-2);
  transform: scale(1.15);
  transform-origin: center;
  display: block;
}

.stage-hud-top {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.stage-hud-bottom {
  position: absolute;
  bottom: 12px;
  left: 12px;
  z-index: 4;
  pointer-events: none;
}

.hud-pill {
  padding: 4px 9px;
  border-radius: var(--radius-xs);
  background-color: var(--color-surface);
  border: var(--border-thin);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.68rem;
  font-weight: 800;
  color: var(--color-text);
}

/* Orange Pill-shaped clickable EXPAND button */
.hud-expand-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 15px;
  border-radius: var(--radius-pill);
  background-color: var(--accent-lime);
  color: var(--color-text);
  border: var(--border-heavy);
  box-shadow: var(--shadow-hard-sm);
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast);
}

.stage-media-box:hover .hud-expand-pill {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-hard);
}

.stage-media-box:active .hud-expand-pill {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0px var(--color-border);
}

.stage-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.stage-title-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stage-item-title {
  margin: 0;
  text-transform: uppercase;
}

.stage-item-sub {
  margin: 0;
  font-weight: 700;
}

.stage-desc {
  margin: 0;
}

.stage-features-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.feature-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-xs);
  font-size: 0.68rem;
  font-weight: 800;
}

.lime-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--accent-lime);
  border: 1.5px solid var(--color-border);
}

.stage-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
  gap: var(--space-2);
}

.meta-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 10px;
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-xs);
}

.meta-key {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.58rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.meta-val {
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--color-text);
}

.stage-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-top: var(--space-2);
}

.stage-cta-btn {
  flex: 1;
}

/* =========================================================================
   EXPANDED LIGHTBOX MODAL
   ========================================================================= */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  min-height: unset;
  background-color: rgba(14, 14, 17, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.lightbox-card {
  width: 100%;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-5);
}

.lightbox-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.lightbox-title-group {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.lightbox-close-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: var(--border-heavy);
  background-color: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-hard-sm);
  font-weight: 800;
  cursor: pointer;
}

.lightbox-close-btn:hover {
  background-color: var(--accent-pink);
  color: #ffffff;
}

.lightbox-viewport {
  position: relative;
  width: 100%;
  height: min(56vh, 460px);
  background-color: var(--color-surface);
  border: var(--border-heavy);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.lightbox-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: var(--space-6);
}

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.lightbox-stepper {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.step-pill-btn {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-xs);
}

.modal-pop-enter-active,
.modal-pop-leave-active {
  transition: opacity 160ms ease;
}

.modal-pop-enter-from,
.modal-pop-leave-to {
  opacity: 0;
}
</style>
