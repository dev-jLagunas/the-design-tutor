<!-- components/movements/design-02/Design02Section02.vue -->
<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import type { UniversalSectionBlock } from "~/types/schema";

interface Props {
  data: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = defineProps<Props>();

const guideImages: Record<string, string> = {
  // Live mode keys
  "step-booking": "/images/design02/design02-sect02-img01.webp",
  "step-arrival": "/images/design02/design02-sect02-img02.webp",
  "step-sanctuary": "/images/design02/design02-sect02-img03.webp",
  // Edu mode keys
  "root-mingei":
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=900&auto=format&fit=crop",
  "root-scandinavian":
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=900&auto=format&fit=crop",
  "root-kinfolk":
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop",
};

const sectionRef = ref<HTMLElement | null>(null);
const panelRefs = ref<HTMLElement[]>([]);
const activeIndex = ref(0);

const activeItem = computed(() => {
  if (activeIndex.value < 0) return null;
  return props.data.items?.[activeIndex.value] ?? null;
});

const itemImage = (id?: string) =>
  guideImages[id || "step-booking"] ||
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=900&auto=format&fit=crop";

let gsap: any;
let gsapCtx: any;

// ---------------------------------------------------------------------------
// Scheduled Affordance Pulse: Highlights collapsed plus buttons every 5s
// ---------------------------------------------------------------------------
let pulseTimer: ReturnType<typeof setInterval> | null = null;
const isPulsing = ref(false);

const triggerAffordancePulse = () => {
  if (isPulsing.value) return;
  isPulsing.value = true;
  setTimeout(() => {
    isPulsing.value = false;
  }, 1200);
};

const startPulseSchedule = () => {
  stopPulseSchedule();
  triggerAffordancePulse();
  pulseTimer = setInterval(() => {
    triggerAffordancePulse();
  }, 5000);
};

const stopPulseSchedule = () => {
  if (pulseTimer) {
    clearInterval(pulseTimer);
    pulseTimer = null;
  }
};

// ---------------------------------------------------------------------------
// Transition Choreography
// ---------------------------------------------------------------------------
const transitionToPanel = (index: number, isManual = true) => {
  if (activeIndex.value === index) return;

  const previous = activeIndex.value;
  activeIndex.value = index;

  nextTick(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
    const activePanelEl = panelRefs.value[index];
    if (!activePanelEl) return;

    if (isMobile && isManual) {
      activePanelEl.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    if (!gsap) return;

    const contentInside = activePanelEl.querySelector(".panel-inner-expanded");
    if (contentInside) {
      const direction = index > previous ? 1 : -1;
      gsap.fromTo(
        contentInside,
        {
          x: isMobile ? 0 : direction * 28,
          y: isMobile ? 18 : 0,
          opacity: 0,
          scale: 0.98,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
        },
      );
    }
  });
};

const handlePanelClick = (index: number) => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

  if (isMobile && activeIndex.value === index) {
    activeIndex.value = -1;
    return;
  }

  transitionToPanel(index, true);
};

const initAnimations = async () => {
  if (import.meta.server || !sectionRef.value) return;
  const gsapModule = await import("gsap");
  const scrollModule = await import("gsap/ScrollTrigger");
  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();
  gsapCtx = gsap.context(() => {
    // 1. Header Elements (Removed nonexistent .header-squiggle-wrap)
    gsap.fromTo(
      [
        ".section-eyebrow",
        ".section-title",
        ".section-description",
        ".vertical-eyebrow-text",
      ],
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".editorial-heading",
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      },
    );

    // 2. Accordion Panels Reveal + Start Periodic Affordance Pulse
    gsap.fromTo(
      ".accordion-panel",
      {
        y: 44,
        opacity: 0,
        scale: 0.96,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".accordion-track",
          start: "top 82%",
          toggleActions: "play reverse play reverse",
          onEnter: () => startPulseSchedule(),
          onLeave: () => stopPulseSchedule(),
          onEnterBack: () => startPulseSchedule(),
          onLeaveBack: () => stopPulseSchedule(),
        },
      },
    );
  }, sectionRef.value);
};

watch(
  () => props.data.items,
  (items) => {
    if (!items?.length) activeIndex.value = 0;
    else if (activeIndex.value >= items.length) activeIndex.value = 0;
  },
  { deep: true },
);

watch(
  () => [props.data, props.isEdu],
  () => initAnimations(),
  { deep: true },
);

onMounted(() => {
  initAnimations();
});

onBeforeUnmount(() => {
  stopPulseSchedule();
  gsapCtx?.revert();
});

const scrollToBooking = (href?: string) => {
  if (typeof window === "undefined") return;
  const targetId = href?.startsWith("#") ? href : "#booking";
  const el =
    document.querySelector(targetId) || document.querySelector("#booking");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", "#booking");
  }
};
</script>

<template>
  <section
    ref="sectionRef"
    :id="data.id || 'guide'"
    class="editorial-guide-section"
  >
    <div class="editorial-shell">
      <!-- =====================================================================
           1. SECTION HEADING (Standard Header Alignment)
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow">
              <span>{{
                isEdu
                  ? "3-BEAT HISTORICAL BREAKDOWN"
                  : data.badge || "専用駐車場完備・お出迎えあり"
              }}</span>
            </span>
          </div>

          <h2 class="section-title font-display">
            <span>{{ data.title }}</span>
          </h2>

          <p
            v-if="data.description"
            class="section-description font-body text-secondary"
          >
            {{ data.description }}
          </p>
        </div>

        <!-- Vertical Japanese Eyebrow Spine (Right Flank on Desktop) -->
        <div class="heading-right-flank d-desktop-only">
          <div class="vertical-eyebrow-spine">
            <span class="vertical-eyebrow-text font-display vertical-text">
              {{ isEdu ? "HISTORICAL ARCHAEOLOGY" : "初訪案内・手順帖" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. TWO-WAY EXPANDING ACCORDION PANELS
           ===================================================================== -->
      <div v-if="data.items?.length" class="accordion-experience">
        <div class="accordion-track">
          <article
            v-for="(item, idx) in data.items"
            :key="item.id || idx"
            ref="panelRefs"
            class="accordion-panel"
            :class="[
              `accent--${item.metadata?.accent || 'pink'}`,
              { 'is-active': activeIndex === idx },
            ]"
            @click="handlePanelClick(idx)"
          >
            <!-- 2.1 Collapsed State Strip (With Dynamic Affordance Icon) -->
            <div v-show="activeIndex !== idx" class="panel-collapsed-strip">
              <span class="strip-index font-body">0{{ idx + 1 }}</span>
              <span class="strip-title-text font-display">
                {{ item.title }}
              </span>

              <!-- UX Click Indicator (Pulsing every 5s & on view entrance) -->
              <div
                class="toggle-affordance-btn"
                :class="{ 'is-pulsing': isPulsing }"
                aria-hidden="true"
              >
                <Icon name="lucide:plus" class="affordance-icon" />
              </div>
            </div>

            <!-- 2.2 Expanded State (Rich Content) -->
            <div v-show="activeIndex === idx" class="panel-inner-expanded">
              <!-- Left Visual Frame with Crest Motif -->
              <div class="panel-visual-frame">
                <img
                  :src="itemImage(item.id)"
                  :alt="item.title"
                  class="panel-photo"
                  loading="lazy"
                />

                <span v-if="item.badge" class="visual-badge-pill">
                  {{ item.badge }}
                </span>
              </div>

              <!-- Right Detail Column -->
              <div class="panel-text-block">
                <div class="panel-heading-row">
                  <div class="heading-meta">
                    <span class="step-num-pill font-body">0{{ idx + 1 }}</span>
                    <h3 class="panel-main-title font-display text-primary">
                      {{ item.title }}
                    </h3>
                  </div>
                  <!-- Collapse Indicator on Mobile -->
                  <button
                    type="button"
                    class="mobile-close-icon d-mobile-only"
                    aria-label="Collapse panel"
                  >
                    <Icon name="lucide:minus" class="affordance-icon" />
                  </button>
                </div>

                <p
                  v-if="item.description"
                  class="panel-description font-body text-secondary"
                >
                  {{ item.description }}
                </p>

                <!-- Features Checklist with Minimal Pink Dots -->
                <div v-if="item.features?.length" class="panel-features-wrap">
                  <ul class="features-list font-body caption-text">
                    <li v-for="(feat, fIdx) in item.features" :key="fIdx">
                      <span class="feature-dot" aria-hidden="true"></span>
                      <span>{{ feat }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Primary CTA Action (Explicitly Routes to Booking) -->
                <div class="panel-action-bar">
                  <a
                    :href="'#booking'"
                    class="btn-pink-soft full-width-mobile"
                    @click.stop="scrollToBooking('#booking')"
                  >
                    <span>{{
                      data.primaryAction?.label || "空き状況を確認する"
                    }}</span>
                    <Icon name="lucide:arrow-right" class="cta-arrow" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <!-- Footnote Context -->
      <footer class="editorial-footer">
        <p v-if="data.body" class="caption-text text-secondary font-body">
          {{ data.body }}
        </p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Section Canvas */
.editorial-guide-section {
  position: relative;
  background-color: var(--color-bg);
  min-height: auto;
  padding-block: var(--space-12) var(--space-16);
  padding-inline: 0.5rem;
  overflow: hidden;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .editorial-guide-section {
    padding-inline: 1.5rem;
  }
}

.editorial-shell {
  width: min(1300px, 100%);
  margin-inline: auto;
}

/* =============================================================================
   1. SECTION HEADING
   ============================================================================= */
.editorial-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-8);
  padding-bottom: var(--space-6);
}

.heading-main {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 760px;
}

.badge-row {
  display: flex;
  align-items: center;
}

.section-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 14px;
  background-color: var(--accent-yellow);
  color: var(--color-text);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: var(--line-height-normal);
}

.section-title {
  margin: 0;
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  line-height: var(--line-height-normal);
  color: var(--color-text);
}

.section-description {
  max-width: 540px;
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

/* Desktop-Only Vertical Eyebrow Spine */
.heading-right-flank {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--space-1);
}

.vertical-eyebrow-spine {
  display: flex;
  align-items: flex-start;
}

.vertical-eyebrow-text {
  font-size: var(--text-lg);
  letter-spacing: 0.26em;
  color: var(--accent-pink);
  line-height: var(--line-height-normal);
}

/* =============================================================================
   2. TWO-WAY EXPANDING ACCORDION
   ============================================================================= */
.accordion-experience {
  padding-block: var(--space-6);
}

.accordion-track {
  display: flex;
  align-items: stretch;
  gap: var(--space-4);
  min-height: 520px;
}

/* Panel Baseline */
.accordion-panel {
  position: relative;
  display: flex;
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(45, 39, 36, 0.02);
  transition:
    flex 560ms cubic-bezier(0.16, 1, 0.3, 1),
    border-color var(--transition-smooth),
    background-color var(--transition-smooth),
    box-shadow var(--transition-smooth);
}

.accordion-panel:not(.is-active) {
  flex: 0 0 88px;
}

.accordion-panel:not(.is-active):hover {
  background-color: rgba(222, 134, 152, 0.08);
  border-color: var(--color-border-strong);
  box-shadow: 0 6px 24px rgba(45, 39, 36, 0.05);
}

.accordion-panel.is-active {
  flex: 1 1 0%;
  cursor: default;
  border-color: var(--color-border-strong);
  background-color: rgba(251, 248, 244, 0.4);
}

/* 2.1 Collapsed Strip (Minimal with Plus Icon Indicator) */
.panel-collapsed-strip {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-6) var(--space-2);
  user-select: none;
}

.strip-index {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--accent-pink);
}

.strip-title-text {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: var(--text-lg);
  letter-spacing: 0.22em;
  color: var(--color-text);
  line-height: var(--line-height-normal);
  white-space: nowrap;
  margin-block: auto;
}

/* Affordance Indicator Button with Periodic Beacon Pulse */
.toggle-affordance-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-pill);
  background: rgba(251, 248, 244, 0.9);
  border: 1px solid var(--color-border);
  color: var(--accent-pink);
  transition: all var(--transition-smooth);
}

.toggle-affordance-btn.is-pulsing {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
  transform: scale(1.18);
  box-shadow: 0 0 16px rgba(222, 134, 152, 0.45);
}

.accordion-panel:not(.is-active):hover .toggle-affordance-btn {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
  transform: rotate(90deg);
}

.affordance-icon {
  width: 14px;
  height: 14px;
}

/* 2.2 Expanded Panel Inner Canvas */
.panel-inner-expanded {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: var(--space-6);
  padding: var(--space-6);
  box-sizing: border-box;
}

/* Structured Image Container (Border Removed) */
.panel-visual-frame {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: visible;
}

.panel-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius-md);
  display: block;
}

.visual-badge-pill {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  backdrop-filter: blur(4px);
  background-color: var(--accent-yellow);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  font-size: var(--text-sm);
  color: var(--color-surface);
}

/* Simplified Text Block */
.panel-text-block {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-2) 0;
}

.panel-heading-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
}

.heading-meta {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
}

.step-num-pill {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--accent-pink);
  flex-shrink: 0;
}

.panel-main-title {
  margin: 0;
  font-size: var(--text-2xl);
  line-height: var(--line-height-normal);
}

.panel-description {
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

.panel-features-wrap {
  display: flex;
  flex-direction: column;
}

.features-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
}

/* Minimal Pink Bullet Point Marker */
.feature-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--accent-pink);
  flex-shrink: 0;
}

.panel-action-bar {
  display: flex;
  flex-direction: column;
  margin-top: auto;
  padding-top: var(--space-2);
}

.cta-arrow {
  width: 14px;
  height: 14px;
}

/* Footer Colophon */
.editorial-footer {
  text-align: center;
  padding-top: var(--space-4);
}

/* =============================================================================
   3. RESPONSIVE BREAKPOINTS
   ============================================================================= */
@media (min-width: 1024px) {
  .d-desktop-only {
    display: flex !important;
  }
  .d-mobile-only {
    display: none !important;
  }
}

@media (max-width: 1023px) {
  .d-desktop-only {
    display: none !important;
  }
  .d-mobile-only {
    display: flex !important;
  }

  .accordion-track {
    flex-direction: column;
    min-height: auto;
    gap: var(--space-3);
  }

  .accordion-panel:not(.is-active) {
    flex: 0 0 auto;
    min-height: 56px;
  }

  .panel-collapsed-strip {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
  }

  .strip-title-text {
    writing-mode: horizontal-tb !important;
    text-orientation: mixed !important;
    font-size: var(--text-base);
    white-space: normal;
    margin-block: 0;
    margin-right: auto;
  }

  .mobile-close-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: var(--radius-pill);
    background: transparent;
    border: 1px solid var(--color-border);
    color: var(--accent-pink);
    cursor: pointer;
  }

  .accordion-panel.is-active {
    cursor: pointer;
  }

  .panel-inner-expanded {
    grid-template-columns: 1fr;
    padding: var(--space-4);
    gap: var(--space-4);
  }

  .panel-visual-frame {
    min-height: 0;
    height: 220px;
    max-height: 220px;
  }

  .panel-photo {
    height: 220px;
    max-height: 220px;
  }

  .full-width-mobile {
    width: 100%;
  }
}

@media (max-width: 639px) {
  .panel-main-title {
    font-size: var(--text-xl);
  }
}
</style>
