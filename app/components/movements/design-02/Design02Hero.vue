<!-- components/movements/design-02/Design02Hero.vue -->
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from "vue";
import type { UniversalSectionBlock } from "~/types/schema";

interface Props {
  data: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = defineProps<Props>();

const heroRootRef = ref<HTMLElement | null>(null);
let gsapCtx: any = null;

const initAnimations = async () => {
  if (import.meta.server) return;
  const { gsap } = await import("gsap");

  await nextTick();
  if (gsapCtx) gsapCtx.revert();
  if (!heroRootRef.value) return;

  gsapCtx = gsap.context(() => {
    // 1. Entrance timeline
    const enterTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    enterTl
      .fromTo(
        ".hero-img-wrap",
        { opacity: 0, scale: 1.05 },
        {
          opacity: 1,
          scale: 1.0,
          duration: 1.4,
          onComplete: () => {
            // 2. Slow ambient continuous zoom
            gsap.to(".hero-img", {
              scale: 1.06,
              duration: 22,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          },
        },
      )
      .fromTo(
        [".hero-eyebrow-line", ".hero-title", ".hero-squiggle-wrap"],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.12 },
        "-=1.0",
      )
      .fromTo(
        [".hero-subtitle", ".hero-description", ".hero-actions"],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 },
        "-=0.7",
      )
      .fromTo(
        ".tidbit-cell",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
        "-=0.5",
      );
  }, heroRootRef.value);
};

onMounted(() => {
  initAnimations();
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
  <section ref="heroRootRef" :id="data.id || 'hero'" class="hero-stage">
    <!-- 1. Background Image (Zero Filtering, Pure Visibility) -->
    <div class="hero-img-wrap">
      <img
        v-if="typeof data.heroImage === 'object' && data.heroImage?.src"
        :src="data.heroImage.src"
        :alt="data.heroImage.alt || data.title"
        class="hero-img"
      />
      <img
        v-else-if="typeof data.heroImage === 'string'"
        :src="data.heroImage"
        :alt="data.title"
        class="hero-img"
      />
    </div>

    <!-- 2. Foreground Content Container -->
    <div class="container hero-container">
      <div class="hero-content">
        <!-- Eyebrow & Live Studio Badge -->
        <div class="hero-eyebrow-line">
          <span v-if="data.eyebrow" class="eyebrow-text">{{
            data.eyebrow
          }}</span>
          <span v-if="data.badge" class="eyebrow-badge">{{ data.badge }}</span>
        </div>

        <!-- Headline -->
        <h1 class="hero-title font-display">
          <span class="title-main">{{ data.title }}</span>
          <span v-if="data.titleItalic" class="title-sub">{{
            data.titleItalic
          }}</span>
        </h1>

        <!-- Hand-drawn SVG highlight -->
        <div class="hero-squiggle-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 280 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="squiggle-svg"
          >
            <path
              d="M3 10C35 3 65 15 98 8C131 2 160 15 193 8C226 2 250 13 277 8"
              stroke="var(--accent-orange)"
              stroke-width="2.4"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <!-- Subtitle & Description -->
        <p v-if="data.subtitle" class="hero-subtitle">
          {{ data.subtitle }}
        </p>

        <p v-if="data.description" class="hero-description text-secondary">
          {{ data.description }}
        </p>

        <!-- Actions -->
        <div class="hero-actions">
          <a
            v-if="data.primaryAction"
            :href="data.primaryAction.href"
            class="btn-primary-morph"
            @click.prevent="scrollToTarget(data.primaryAction.href)"
          >
            <span>{{ data.primaryAction.label }}</span>
            <span class="arrow-glyph" aria-hidden="true">→</span>
          </a>

          <a
            v-if="data.secondaryAction"
            :href="data.secondaryAction.href"
            class="btn-secondary-quiet"
            @click.prevent="scrollToTarget(data.secondaryAction.href)"
          >
            <span>{{ data.secondaryAction.label }}</span>
          </a>
        </div>

        <!-- 3. Grounded Tidbits Dock -->
        <div
          v-if="data.metrics?.length || data.tags?.length"
          class="tidbits-dock"
        >
          <!-- Structured Metrics Strip -->
          <div v-if="data.metrics?.length" class="metrics-row">
            <div
              v-for="(metric, idx) in data.metrics"
              :key="idx"
              class="tidbit-cell metric-cell"
            >
              <span class="metric-num font-display">{{ metric.value }}</span>
              <span class="metric-heading">{{ metric.label }}</span>
              <span v-if="metric.caption" class="metric-text text-xs">{{
                metric.caption
              }}</span>
            </div>
          </div>

          <!-- Structured Tags Strip -->
          <div v-if="data.tags?.length" class="tags-row">
            <span
              v-for="(tag, tIdx) in data.tags"
              :key="tIdx"
              class="tidbit-cell tag-chip"
            >
              <span class="chip-dot"></span>
              <span>{{ tag }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

.hero-stage {
  position: relative;
  min-height: 90vh;
  min-height: 90dvh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-block: var(--space-12) var(--space-8);
}

/* Background Image Wrap */
.hero-img-wrap {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

/* Clean Image with Zero Filters */
.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 80% center;
  transform-origin: 80% center;
  display: block;
}

.hero-container {
  position: relative;
  z-index: 2;
  width: 100%;
}

.hero-content {
  max-width: 600px;
}

/* Eyebrow */
.hero-eyebrow-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.eyebrow-text {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  letter-spacing: 0.14em;
  color: var(--color-muted);
  font-weight: 600;
}

.eyebrow-badge {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  background: rgba(244, 236, 225, 0.85);
  padding: 3px 10px;
  border-radius: var(--radius-sm);
}

/* Headline */
.hero-title {
  font-size: clamp(2.3rem, 5vw, 3.8rem);
  line-height: 1.22;
  letter-spacing: -0.015em;
  color: var(--color-text);
  margin: 0;
  display: flex;
  flex-direction: column;
}

.title-sub {
  font-style: normal;
  display: block;
}

/* Highlight SVG */
.hero-squiggle-wrap {
  width: 100%;
  max-width: 250px;
  margin-top: var(--space-2);
  margin-bottom: var(--space-6);
}

.squiggle-svg {
  width: 100%;
  height: auto;
  display: block;
}

/* Copy */
.hero-subtitle {
  font-size: var(--text-lg);
  line-height: 1.6;
  color: var(--color-text);
  font-weight: 500;
  margin: 0 0 var(--space-3) 0;
}

.hero-description {
  font-size: var(--text-sm);
  line-height: 1.8;
  margin: 0 0 var(--space-8) 0;
}

/* Actions */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-12);
}

.btn-primary-morph {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: 14px 28px;
  background-color: var(--accent-pink);
  color: #ffffff;
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.04em;
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(222, 134, 152, 0.25);
  transition:
    border-radius 260ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 220ms ease,
    box-shadow 220ms ease;
}

.btn-primary-morph:hover {
  border-radius: 18px 4px 18px 4px;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(222, 134, 152, 0.35);
}

.arrow-glyph {
  display: inline-block;
  transition: transform 220ms ease;
}

.btn-primary-morph:hover .arrow-glyph {
  transform: translateX(4px);
}

.btn-secondary-quiet {
  display: inline-flex;
  align-items: center;
  padding: 14px 20px;
  background-color: transparent;
  color: var(--color-text-secondary);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0.02em;
  border-radius: 6px;
  transition:
    background-color var(--transition-smooth),
    color var(--transition-smooth);
}

.btn-secondary-quiet:hover {
  background-color: rgba(244, 236, 225, 0.75);
  color: var(--color-text);
}

/* Tidbits Dock */
.tidbits-dock {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 560px;
}

.metrics-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid rgba(232, 222, 209, 0.6);
}

.metric-cell {
  display: flex;
  flex-direction: column;
}

.metric-num {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.1;
}

.metric-heading {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text);
  margin-top: 3px;
}

.metric-text {
  color: var(--color-text-secondary);
  line-height: 1.35;
  margin-top: 2px;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
}

.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-family: var(--font-body);
}

.chip-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--accent-orange);
}

/* Responsive Overrides */
@media (max-width: 900px) {
  .hero-img {
    object-position: center center;
    transform-origin: center center;
  }
  .metrics-row {
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
}

@media (max-width: 600px) {
  .hero-img {
    object-position: left center;
    transform-origin: left center;
  }
}
</style>
