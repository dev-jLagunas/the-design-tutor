<!-- components/movements/design-02/Design02Hero.vue -->
<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  nextTick,
  watch,
} from "vue";
import type { UniversalSectionBlock } from "~/types/schema";

interface Props {
  data: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = defineProps<Props>();

// Editorial Image Deck
const heroImages = [
  "https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1754799670410-b282791342c3?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1754951661104-2a13d50d4741?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1612887390768-fb02affea7a6?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
];

const moePortraitUrl = "/images/design02/design02-moe-main-pic.jpg";

const activeIndex = ref(0);
let carouselTimer: ReturnType<typeof setInterval> | null = null;

const prevIndex = computed(() => {
  return (activeIndex.value - 1 + heroImages.length) % heroImages.length;
});

const nextIndex = computed(() => {
  return (activeIndex.value + 1) % heroImages.length;
});

const startCarousel = () => {
  stopCarousel();
  carouselTimer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % heroImages.length;
  }, 4800);
};

const stopCarousel = () => {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
};

const setSlide = (idx: number) => {
  activeIndex.value = idx;
  startCarousel();
};

const heroRootRef = ref<HTMLElement | null>(null);
let gsapCtx: any = null;

const initAnimations = async () => {
  if (import.meta.server) return;
  const { gsap } = await import("gsap");

  await nextTick();
  if (gsapCtx) gsapCtx.revert();
  if (!heroRootRef.value) return;

  gsapCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      [".editorial-triptych-stage", ".mobile-visual-wrap"],
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 1.2 },
    )
      .fromTo(
        [".mag-vertical-title", ".mobile-hero-title"],
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
        "-=0.9",
      )
      .fromTo(
        [
          ".mag-author-credit",
          ".mag-scallop",
          ".mag-ambient-wave",
          ".desktop-actions-bottom",
          ".moe-portrait-wrap",
        ],
        { opacity: 0 },
        { opacity: 1, duration: 0.8, stagger: 0.08 },
        "-=0.6",
      )
      .fromTo(
        ".mag-bottom-dock",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.4",
      );
  }, heroRootRef.value);
};

onMounted(() => {
  initAnimations();
  startCarousel();
});

watch(
  () => props.data,
  () => {
    initAnimations();
  },
  { deep: true },
);

onBeforeUnmount(() => {
  if (gsapCtx) gsapCtx.revert();
  stopCarousel();
});

const scrollToTarget = (href?: string) => {
  if (!href) return;
  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
  window.location.hash = href;
};
</script>

<template>
  <section
    ref="heroRootRef"
    :id="data.id || 'hero'"
    class="magazine-hero-stage"
  >
    <!-- =========================================================================
         LAYOUT A: DESKTOP EDITORIAL GRID (Active on 768px and up)
         ========================================================================= -->
    <div class="container desktop-editorial-layout d-desktop-only">
      <!-- 1. Left Editorial Column: Vertical Headline -->
      <div class="col-editorial-left">
        <div class="title-vertical-wrap">
          <h1 class="mag-vertical-title font-display">
            <span class="vertical-line-1">{{ data.title }}</span>
            <span
              v-if="data.titleItalic"
              class="vertical-line-2 title-sub-glyph"
            >
              {{ data.titleItalic }}
            </span>
          </h1>
        </div>
      </div>

      <!-- 2. Center Column: 3-Image Circular Triptych Carousel -->
      <div class="col-editorial-center">
        <div class="editorial-triptych-stage">
          <!-- Scallop Crest strictly locked relative to image container -->
          <div class="mag-scallop-crest" aria-hidden="true">
            <svg viewBox="0 0 320 54" fill="none" class="mag-scallop">
              <path
                d="M2 42C12 28 24 28 34 42C44 28 56 28 66 42C76 28 88 28 98 42C108 28 120 28 130 42C140 28 152 28 162 42C172 28 184 28 194 42C204 28 216 28 226 42C236 28 248 28 258 42C268 28 280 28 290 42C300 28 312 28 318 42"
                stroke="var(--accent-yellow)"
                stroke-width="2.1"
                stroke-linecap="round"
              />
            </svg>
          </div>

          <!-- Cards Stack -->
          <div
            v-for="(imgSrc, idx) in heroImages"
            :key="imgSrc"
            class="triptych-card"
            :class="{
              'is-center': idx === activeIndex,
              'is-left': idx === prevIndex,
              'is-right': idx === nextIndex,
              'is-hidden':
                idx !== activeIndex && idx !== prevIndex && idx !== nextIndex,
            }"
            @click="setSlide(idx)"
          >
            <img
              :src="imgSrc"
              :alt="data.title"
              class="plate-img"
              loading="lazy"
            />
          </div>

          <!-- Dot Pagination inside center frame -->
          <div class="plate-dots-indicator" aria-hidden="true">
            <span
              v-for="(_, dotIdx) in heroImages"
              :key="dotIdx"
              class="plate-dot"
              :class="{ 'is-active': activeIndex === dotIdx }"
              @click.stop="setSlide(dotIdx)"
            ></span>
          </div>
        </div>

        <!-- Ambient Wave Line with Honey-Yellow Dot -->
        <div class="mag-wave-accent" aria-hidden="true">
          <svg viewBox="0 0 240 28" fill="none" class="mag-ambient-wave">
            <path
              d="M3 14C32 2 58 26 88 14C118 2 144 26 174 14C204 2 222 22 237 14"
              stroke="var(--accent-yellow)"
              stroke-width="1.4"
              stroke-linecap="round"
            />
          </svg>
          <span class="yellow-accent-dot"></span>
        </div>

        <!-- Vertical Nuance Feature Words (Left Flank) -->
        <ul
          v-if="data.tags?.length"
          class="mag-feature-stack font-body mag-copy-block"
        >
          <li v-for="(tag, idx) in data.tags" :key="idx" class="feature-item">
            {{ tag }}
          </li>
        </ul>
      </div>

      <!-- 3. Right Editorial Column: Signature -> Copy -> CTAs -> Moe Photo -->
      <div class="col-editorial-right">
        <!-- Atelier Signature -->
        <div class="mag-author-credit">
          <span class="author-kanji font-display">Nails by Moe</span>
          <div class="sidebar-squiggle-wrap" aria-hidden="true">
            <svg
              viewBox="0 0 160 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="organic-squiggle"
            >
              <path
                d="M2 7C22 1 42 12 62 6C82 1 102 12 122 6C142 1 152 9 158 6"
              />
            </svg>
          </div>
        </div>

        <!-- Body & Subtitle Context: Clean 1.5 Line Height -->
        <div class="mag-copy-block">
          <p v-if="data.subtitle" class="mag-subtitle font-display">
            {{ data.subtitle }}
          </p>
          <p v-if="data.description" class="mag-description font-body">
            {{ data.description }}
          </p>
        </div>

        <!-- Desktop Action Buttons -->
        <div class="desktop-actions-bottom">
          <a
            v-if="data.primaryAction"
            :href="data.primaryAction.href"
            class="btn-pink-soft editorial-cta-btn"
            @click.prevent="scrollToTarget(data.primaryAction.href)"
          >
            <span>{{ data.primaryAction.label }}</span>
            <Icon name="lucide:arrow-right" class="cta-icon" />
          </a>

          <a
            v-if="data.secondaryAction"
            :href="data.secondaryAction.href"
            class="mag-secondary-link font-body text-sm"
            @click.prevent="scrollToTarget(data.secondaryAction.href)"
          >
            <span>{{ data.secondaryAction.label }}</span>
            <Icon name="lucide:arrow-up-right" class="sub-arrow" />
          </a>
        </div>

        <!-- Moe Photo (Organic Forest Portrait Greeting) -->
        <div
          class="moe-portrait-wrap"
          aria-label="Nail artist Moe greeting visitors"
        >
          <div class="moe-avatar-frame">
            <img
              :src="moePortraitUrl"
              alt="ネイリスト Moe"
              class="moe-avatar-img"
              loading="lazy"
            />
          </div>
          <div class="moe-caption">
            <div class="moe-title-row">
              <span class="moe-name font-display">Moe</span>
              <span class="moe-role font-body">/ Atelier Owner</span>
              <Icon name="lucide:sparkles" class="moe-sparkle-icon" />
            </div>
            <span class="moe-sub font-body text-xs"
              >自爪を育てる、心地よい時間を。</span
            >
          </div>
        </div>
      </div>
    </div>

    <!-- =========================================================================
         LAYOUT B: BALANCED WARM MINIMALIST MOBILE LAYOUT (<= 767px)
         ========================================================================= -->
    <div class="container mobile-stage-layout d-mobile-only">
      <!-- Top Eyebrow Tag -->
      <div class="mobile-badge-row">
        <span class="mobile-pill-badge font-body">{{
          data.eyebrow || "HAKUSAN // PRIVATE ATELIER"
        }}</span>
      </div>

      <!-- Large High-Contrast Headline -->
      <h1 class="mobile-hero-title font-display">
        <span class="title-line">{{ data.title }}</span>
        <span v-if="data.titleItalic" class="mobile-title-accent title-line">
          {{ data.titleItalic }}
        </span>
      </h1>

      <!-- Balanced Visual Carousel -->
      <div class="mobile-visual-wrap">
        <div class="mobile-scallop-crest" aria-hidden="true">
          <svg viewBox="0 0 240 38" fill="none">
            <path
              d="M2 28C10 18 20 18 28 28C36 18 46 18 54 28C62 18 72 18 80 28C88 18 98 18 106 28C114 18 124 18 132 28C140 18 150 18 158 28C166 18 176 18 184 28C192 18 202 18 210 28C218 18 228 18 236 28"
              stroke="var(--accent-yellow)"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div class="mobile-card-carousel">
          <div
            v-for="(imgSrc, idx) in heroImages"
            :key="'mob-' + imgSrc"
            class="mobile-card"
            :class="{
              'is-center': idx === activeIndex,
              'is-left': idx === prevIndex,
              'is-right': idx === nextIndex,
              'is-hidden':
                idx !== activeIndex && idx !== prevIndex && idx !== nextIndex,
            }"
            @click="setSlide(idx)"
          >
            <img
              :src="imgSrc"
              :alt="data.title"
              class="mobile-plate-img"
              loading="lazy"
            />
          </div>

          <div class="mobile-dots" aria-hidden="true">
            <span
              v-for="(_, dotIdx) in heroImages"
              :key="'mobdot-' + dotIdx"
              class="mobile-dot"
              :class="{ 'is-active': activeIndex === dotIdx }"
              @click.stop="setSlide(dotIdx)"
            ></span>
          </div>
        </div>

        <div class="mobile-wave-accent" aria-hidden="true">
          <svg viewBox="0 0 200 20" fill="none">
            <path
              d="M2 10C24 2 46 18 68 10C90 2 112 18 134 10C156 2 178 18 198 10"
              stroke="var(--accent-yellow)"
              stroke-width="1.4"
              stroke-linecap="round"
            />
          </svg>
        </div>
      </div>

      <!-- High-Contrast Body Copy -->
      <div class="mobile-text-card">
        <p v-if="data.subtitle" class="mobile-subtitle font-display">
          {{ data.subtitle }}
        </p>
        <p v-if="data.description" class="mobile-description font-body">
          {{ data.description }}
        </p>
      </div>

      <!-- Mobile Actions (Filled primary CTA + link) -->
      <div class="mobile-actions-stack">
        <a
          v-if="data.primaryAction"
          :href="data.primaryAction.href"
          class="btn-pink-soft mobile-full-cta"
          @click.prevent="scrollToTarget(data.primaryAction.href)"
        >
          <span>{{ data.primaryAction.label }}</span>
          <Icon name="lucide:arrow-right" class="cta-icon" />
        </a>

        <a
          v-if="data.secondaryAction"
          :href="data.secondaryAction.href"
          class="mag-secondary-link font-body text-sm"
          @click.prevent="scrollToTarget(data.secondaryAction.href)"
        >
          <span>{{ data.secondaryAction.label }}</span>
          <Icon name="lucide:arrow-up-right" class="sub-arrow" />
        </a>
      </div>

      <!-- Mobile Artist Accent (Clean Organic Profile, No Box/Border) -->
      <div class="mobile-artist-badge">
        <img
          :src="moePortraitUrl"
          alt="Moe"
          class="mobile-avatar"
          loading="lazy"
        />
        <div class="mobile-artist-info font-body text-xs">
          <strong class="artist-name">Nails by Moe</strong>
          <span class="artist-sub-loc font-body"
            >自爪を育てる、心地よい時間を。</span
          >
        </div>
      </div>
    </div>

    <!-- Colophon Footer Row -->
    <div class="container mag-bottom-dock">
      <span class="colophon-studio font-display"
        >白山プライベートネイルアトリエ</span
      >
    </div>
  </section>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Overall Magazine Canvas */
.magazine-hero-stage {
  position: relative;
  background-color: var(--color-bg);
  min-height: calc(100vh - 76px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-block: var(--space-4) var(--space-6);
  overflow: hidden;
  max-width: 1400px;
  margin-inline: auto;
}

/* =============================================================================
   LAYOUT A: DESKTOP EDITORIAL GRID (Strict 768px+ Breakpoint)
   ============================================================================= */
@media (min-width: 768px) {
  .d-mobile-only {
    display: none !important;
  }

  .desktop-editorial-layout {
    position: relative;
    display: grid;
    grid-template-columns: 120px 1fr 280px;
    align-items: center;
    gap: var(--space-4);
    flex: 1;
    max-width: 1400px;
    margin-inline: auto;
  }
}

@media (min-width: 1024px) {
  .desktop-editorial-layout {
    grid-template-columns: 140px 1fr 340px;
    gap: var(--space-6);
  }
}

@media (max-width: 767px) {
  .d-desktop-only {
    display: none !important;
  }
}

/* 1. Desktop Left Column */
.col-editorial-left {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  height: 100%;
  max-height: 560px;
  padding-left: var(--space-2);
  z-index: 10;
}

.title-vertical-wrap {
  display: flex;
  justify-content: flex-start;
}

.mag-vertical-title {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: clamp(2.4rem, 2.8vw, 2.8rem);
  letter-spacing: 0.22em;
  line-height: 1.5;
  color: var(--color-text);
  margin: 0;
  display: flex;
  gap: 0.75rem;
}

.vertical-line-1 {
  display: inline-block;
}

.vertical-line-2 {
  display: inline-block;
  color: var(--color-text-secondary);
}

.title-sub-glyph {
  font-size: 0.88em;
  letter-spacing: 0.16em;
}

/* 2. Desktop Center Column */
.col-editorial-center {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 5;
}

.editorial-triptych-stage {
  position: relative;
  width: 100%;
  max-width: 500px;
  aspect-ratio: 3 / 4;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .editorial-triptych-stage {
    max-width: 360px;
  }
}

.mag-scallop-crest {
  position: absolute;
  top: -1px;
  left: -50px;
  width: 170px;
  z-index: 8;
  pointer-events: none;
}

.mag-scallop {
  width: 100%;
  height: auto;
  display: block;
}

.triptych-card {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-card);
  box-shadow: 0 10px 30px rgba(45, 39, 36, 0.04);
  cursor: pointer;
  transition:
    transform 900ms cubic-bezier(0.16, 1, 0.3, 1),
    filter 900ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 900ms cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, filter, opacity;
}

.plate-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius-md);
  display: block;
}

.triptych-card.is-center {
  z-index: 4;
  transform: translateX(0) scale(1);
  filter: blur(0px);
  opacity: 1;
}

.triptych-card.is-left {
  z-index: 2;
  transform: translateX(-38%) scale(0.6);
  filter: blur(10px);
  opacity: 0.1;
}

.triptych-card.is-right {
  z-index: 2;
  transform: translateX(38%) scale(0.6);
  filter: blur(10px);
  opacity: 0.1;
}

.triptych-card.is-hidden {
  z-index: 1;
  transform: scale(0.6);
  filter: blur(16px);
  opacity: 0;
  pointer-events: none;
}

.plate-dots-indicator {
  position: absolute;
  bottom: 12px;
  right: 14px;
  display: flex;
  gap: 6px;
  z-index: 8;
}

.plate-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: rgba(251, 248, 244, 0.6);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.plate-dot.is-active {
  background-color: var(--accent-pink);
  transform: scale(1.3);
}

.mag-wave-accent {
  position: relative;
  width: 100%;
  max-width: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: var(--space-3);
  z-index: 6;
}

.mag-ambient-wave {
  width: 100%;
  height: auto;
  display: block;
}

.yellow-accent-dot {
  position: absolute;
  right: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--accent-pink);
}

.mag-feature-stack {
  position: absolute;
  top: 36%;
  left: -65px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  z-index: 6;
}

.feature-item {
  font-size: var(--text-base);
  letter-spacing: 0.15em;
  color: var(--color-text);
  white-space: nowrap;
  display: inline-block;
  line-height: 1.5;
}

/* 3. Desktop Right Column (Signature -> Scaled-Up Copy -> CTAs -> Moe Card) */
.col-editorial-right {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: var(--space-4);
  height: 100%;
  max-height: 600px;
  z-index: 10;
  padding-left: var(--space-2);
  margin-left: -8rem;
}

.sidebar-squiggle-wrap {
  width: 130px;
  margin-top: var(--space-2);
}

.mag-author-credit {
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
}

.author-kanji {
  font-size: var(--text-2xl);
  letter-spacing: 0.28em;
  color: var(--color-text);
  font-weight: 600;
  line-height: 1.5;
}

.mag-copy-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-weight: 500;
}

.mag-subtitle {
  font-size: var(--text-lg);
  line-height: 1.5;
  color: var(--color-text);
  margin: 0;
}

.mag-description {
  font-size: var(--text-base);
  line-height: 1.5;
  color: var(--color-text);
  font-family: var(--font-body);
  margin: 0;
}

@media (min-width: 1024px) {
  .mag-subtitle {
    font-size: var(--text-xl);
    line-height: 1.5;
  }
  .mag-description {
    font-size: var(--text-base);
    line-height: 1.5;
  }
}

/* Desktop Actions */
.desktop-actions-bottom {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  width: 100%;
  margin-top: var(--space-1);
}

.editorial-cta-btn {
  width: 100%;
  padding-block: 14px;
  font-size: var(--text-sm);
  line-height: 1.5;
}

.cta-icon,
.sub-arrow {
  width: 15px;
  height: 15px;
}

.mag-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-text-secondary);
  text-decoration: none;
  padding: 4px 0;
  font-size: var(--text-sm);
  line-height: 1.5;
  transition: color var(--transition-smooth);
}

.mag-secondary-link:hover {
  color: var(--accent-pink);
}

/* Moe Greeting: Refined Nature Cutout Style (No Boxy Border) */
.moe-portrait-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: auto;
  padding-block: var(--space-2);
  background: transparent;
  border: none;
}

.moe-avatar-frame {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 14px 4px 14px 4px;
  overflow: hidden;
}

.moe-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.moe-caption {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.moe-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 1.5;
}

.moe-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
}

.moe-role {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.moe-sparkle-icon {
  width: 12px;
  height: 12px;
  color: var(--accent-yellow);
}

.moe-sub {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  line-height: 1.5;
}

/* =============================================================================
   LAYOUT B: BALANCED WARM MINIMALIST MOBILE LAYOUT (<= 767px)
   ============================================================================= */
.mobile-stage-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-4);
  padding-inline: var(--space-4);
  padding-bottom: var(--space-4);
}

.mobile-badge-row {
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-pill-badge {
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-muted);
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  line-height: 1.5;
}

.mobile-hero-title {
  font-size: clamp(1.85rem, 6.8vw, 2.5rem);
  line-height: 1.32;
  color: var(--color-text);
  margin: 0;
  display: flex;
  flex-direction: column;
  margin-top: -0.5rem;
}

.title-line {
  display: block;
}

.mobile-title-accent {
  color: var(--color-text);
  font-size: 0.95em;
}

.mobile-visual-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-block: var(--space-2);
  width: 100%;
}

.mobile-scallop-crest {
  position: absolute;
  top: -14px;
  right: calc(50% - 130px);
  width: 200px;
  z-index: 6;
  pointer-events: none;
}

.mobile-scallop-crest svg {
  width: 100%;
  height: auto;
}

.mobile-card-carousel {
  position: relative;
  width: 200px;
  aspect-ratio: 3 / 4;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-card {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-card);
  box-shadow: 0 10px 28px rgba(45, 39, 36, 0.07);
  cursor: pointer;
  transition:
    transform 800ms cubic-bezier(0.16, 1, 0.3, 1),
    filter 800ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 800ms cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-plate-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mobile-card.is-center {
  z-index: 4;
  transform: translateX(0) scale(1);
  filter: blur(0px);
  opacity: 1;
}

.mobile-card.is-left {
  z-index: 2;
  transform: translateX(-34%) scale(0.72);
  filter: blur(8px);
  opacity: 0.35;
}

.mobile-card.is-right {
  z-index: 2;
  transform: translateX(34%) scale(0.72);
  filter: blur(8px);
  opacity: 0.35;
}

.mobile-card.is-hidden {
  z-index: 1;
  transform: scale(0.6);
  filter: blur(12px);
  opacity: 0;
  pointer-events: none;
}

.mobile-dots {
  position: absolute;
  bottom: 10px;
  right: 12px;
  display: flex;
  gap: 6px;
  z-index: 8;
}

.mobile-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(251, 248, 244, 0.65);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.mobile-dot.is-active {
  background-color: var(--accent-pink);
  transform: scale(1.3);
}

.mobile-wave-accent {
  width: 170px;
  margin-top: var(--space-2);
}

.mobile-wave-accent svg {
  width: 100%;
  height: auto;
}

.mobile-text-card {
  max-width: 440px;
}

.mobile-subtitle {
  font-size: var(--text-lg);
  color: var(--color-text);
  line-height: 1.5;
  margin-top: -1rem;
  text-align: start;
}

.mobile-description {
  font-size: var(--text-base);
  color: var(--color-text);
  line-height: 1.5;
  text-align: start;
}

.mobile-actions-stack {
  width: 100%;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.mobile-full-cta {
  width: 100%;
  padding-block: 14px;
  font-size: var(--text-sm);
  line-height: 1.5;
}

/* Mobile Artist: Pure Minimalist Attribution, Zero Box/Fill */
.mobile-artist-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
  padding: 0;
  background: transparent;
  border: none;
}

.mobile-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px 2px 8px 2px;
  object-fit: cover;
}

.mobile-artist-info {
  display: flex;
  flex-direction: column;
  text-align: left;
  line-height: 1.4;
}

.artist-name {
  color: var(--color-text);
  font-weight: 600;
}

.artist-sub-loc {
  color: var(--color-text-secondary);
  font-size: 0.7rem;
}

/* Bottom Colophon */
.mag-bottom-dock {
  text-align: center;
  padding-top: var(--space-4);
}

.colophon-studio {
  font-size: var(--text-sm);
  letter-spacing: 0.28em;
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
