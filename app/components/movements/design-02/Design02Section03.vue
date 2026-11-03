<!-- components/movements/design-02/Design02Section03.vue -->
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
  data?: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  data: () =>
    ({
      id: "about",
      title: "",
      items: [],
    }) as unknown as UniversalSectionBlock,
  isEdu: false,
});

const trustImages: Record<string, string> = {
  // JNEC certification & delicate, focused artisan craft
  "trust-license":
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",

  // Clean, sanitized sanctuary tools & mindful salon workspace
  "trust-hygiene":
    "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop",

  // Healthy natural nail care, conditioning & gentle bottle prep
  "trust-paragel":
    "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=1200&auto=format&fit=crop",
};

const sectionRef = ref<HTMLElement | null>(null);
const desktopPinStageRef = ref<HTMLElement | null>(null);
const desktopRailRef = ref<HTMLElement | null>(null);
const mobilePinStageRef = ref<HTMLElement | null>(null);

const activeIndex = ref(0);

const activeItem = computed(
  () => props.data?.items?.[activeIndex.value] ?? props.data?.items?.[0],
);

const itemImage = (id?: string) =>
  trustImages[id || "trust-license"] ||
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop";

let gsap: any;
let gsapCtx: any;

const initAnimations = async () => {
  if (import.meta.server || !sectionRef.value) return;
  const gsapModule = await import("gsap");
  const scrollModule = await import("gsap/ScrollTrigger");
  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();

  gsapCtx = gsap.context(() => {
    // 1. Reusable Standard Section Header Entrance
    gsap.fromTo(
      [
        ".section-eyebrow",
        ".section-title",
        ".header-squiggle-wrap",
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

    const itemsCount = props.data?.items?.length || 3;

    // 2. Desktop Synced Horizontal Title Rail (>= 1024px)
    const mm = scrollModule.ScrollTrigger.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!desktopPinStageRef.value || !desktopRailRef.value) return;

      const totalShift = (itemsCount - 1) * 38; // Percentage scroll width offset
      const pinDistance = itemsCount * 550;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: desktopPinStageRef.value,
          start: "top top+=60",
          end: `+=${pinDistance}`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self: any) => {
            const step = Math.min(
              Math.floor(self.progress * itemsCount),
              itemsCount - 1,
            );
            if (step !== activeIndex.value && step >= 0) {
              activeIndex.value = step;
            }
          },
        },
      });

      tl.to(desktopRailRef.value, {
        xPercent: -totalShift,
        ease: "none",
      });
    });

    // 3. Mobile Synced Vertical Pinned Rail (< 1024px)
    mm.add("(max-width: 1023px)", () => {
      if (!mobilePinStageRef.value) return;

      const pinDistance = itemsCount * 360;

      scrollModule.ScrollTrigger.create({
        trigger: mobilePinStageRef.value,
        start: "top top+=50",
        end: `+=${pinDistance}`,
        pin: true,
        scrub: 0.4,
        onUpdate: (self: any) => {
          const step = Math.min(
            Math.floor(self.progress * itemsCount),
            itemsCount - 1,
          );
          if (step !== activeIndex.value && step >= 0) {
            activeIndex.value = step;
          }
        },
      });
    });
  }, sectionRef.value);
};

const selectItem = (index: number) => {
  activeIndex.value = index;
};

watch(
  () => [props.data, props.isEdu],
  () => initAnimations(),
  { deep: true },
);

onMounted(initAnimations);
onBeforeUnmount(() => gsapCtx?.revert());
</script>

<template>
  <section
    v-if="data"
    ref="sectionRef"
    :id="data.id || 'about'"
    class="editorial-trust-section"
  >
    <div class="editorial-shell">
      <!-- =====================================================================
           1. STANDARDIZED SECTION HEADER (Matches Section 01 & 02 Pattern)
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow">
              <span>{{
                isEdu
                  ? "TRUST ARCHITECTURE"
                  : data.badge || "JNEC1級資格保持・衛生管理士"
              }}</span>
            </span>
          </div>

          <h2 class="section-title font-display">
            <span>{{ data.title }}</span>
          </h2>

          <div class="header-squiggle-wrap" aria-hidden="true">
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
              {{ isEdu ? "ARTISAN PROFILE" : "技術資格・衛生規律" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. DESKTOP EXPERIENCE (≥ 1024px)
           Authentic Horizontal Synced Title Rail with Fixed Left Focal Point
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        ref="desktopPinStageRef"
        class="desktop-rail-stage d-desktop-only"
      >
        <div class="desktop-stage-inner">
          <!-- Top Metas & Step Status -->
          <div class="desktop-top-bar">
            <span class="eyebrow-text text-muted">
              {{ isEdu ? "CREDENTIALS // PROOF" : "技術証明・衛生管理" }}
            </span>
            <span class="step-counter-pill font-body text-pink">
              0{{ activeIndex + 1 }} / 0{{ data.items.length }}
            </span>
          </div>

          <!-- Oversized Sliding Horizontal Title Track -->
          <div class="horizontal-rail-mask">
            <div ref="desktopRailRef" class="horizontal-rail-track">
              <button
                v-for="(item, idx) in data.items"
                :key="item.id || idx"
                type="button"
                class="desktop-rail-item"
                :class="{ 'is-active': activeIndex === idx }"
                @click="selectItem(idx)"
              >
                <span class="rail-idx font-body">0{{ idx + 1 }}</span>
                <span class="rail-name font-display">{{ item.title }}</span>
              </button>
            </div>
          </div>

          <!-- Lower Synced Stage: Image & Explanation -->
          <div class="desktop-lower-grid">
            <!-- Left Frame: Prominent Focal Photograph with Scallop Accent -->
            <div class="desktop-photo-frame">
              <div class="mag-scallop-crest" aria-hidden="true">
                <svg viewBox="0 0 320 54" fill="none" class="mag-scallop">
                  <path
                    d="M2 42C12 28 24 28 34 42C44 28 56 28 66 42C76 28 88 28 98 42C108 28 120 28 130 42C140 28 152 28 162 42C172 28 184 28 194 42C204 28 216 28 226 42C236 28 248 28 258 42C268 28 280 28 290 42C300 28 312 28 318 42"
                    stroke="var(--accent-yellow)"
                    stroke-width="2.6"
                    stroke-linecap="round"
                  />
                </svg>
              </div>

              <transition name="image-morph" mode="out-in">
                <img
                  :key="activeItem?.id"
                  :src="itemImage(activeItem?.id)"
                  :alt="activeItem?.title"
                  class="desktop-artisan-photo"
                  loading="lazy"
                />
              </transition>
              <span class="desktop-badge-tag eyebrow-text">
                {{ activeItem?.badge || "VERIFIED" }}
              </span>
            </div>

            <!-- Right Frame: Description & Quote -->
            <div class="desktop-desc-frame">
              <transition name="fade-slide" mode="out-in">
                <div :key="activeItem?.id" class="desktop-desc-inner">
                  <div class="desc-topline">
                    <span
                      class="pill-outline eyebrow-text"
                      :class="`text-${activeItem?.metadata?.accent || 'pink'}`"
                    >
                      <span
                        class="status-dot"
                        :class="`status-dot--${activeItem?.metadata?.accent || 'pink'}`"
                      ></span>
                      {{ activeItem?.subtitle || "CREDENTIAL" }}
                    </span>
                  </div>

                  <h3 class="active-item-title font-display text-primary">
                    {{ activeItem?.title }}
                  </h3>

                  <p class="active-item-description font-body text-secondary">
                    {{ activeItem?.description }}
                  </p>

                  <div v-if="data.body" class="desktop-quote-card">
                    <p class="quote-text font-display text-primary">
                      {{ data.body }}
                    </p>
                  </div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>

      <!-- =====================================================================
           3. MOBILE EXPERIENCE (< 1024px)
           Prominent Full-Bleed Image Background with Centered Vertical Titles
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        ref="mobilePinStageRef"
        class="mobile-rail-stage d-mobile-only"
      >
        <!-- 3.1 Prominent Full-Card Image Backdrop -->
        <div class="mobile-image-backdrop">
          <transition name="image-morph" mode="out-in">
            <img
              :key="activeItem?.id"
              :src="itemImage(activeItem?.id)"
              :alt="activeItem?.title"
              class="mobile-bg-photo"
              loading="lazy"
            />
          </transition>
          <div class="mobile-scrim-overlay" aria-hidden="true"></div>
          <div class="mag-scallop-crest mobile-crest" aria-hidden="true">
            <svg viewBox="0 0 320 54" fill="none" class="mag-scallop">
              <path
                d="M2 42C12 28 24 28 34 42C44 28 56 28 66 42C76 28 88 28 98 42C108 28 120 28 130 42C140 28 152 28 162 42C172 28 184 28 194 42C204 28 216 28 226 42C236 28 248 28 258 42C268 28 280 28 290 42C300 28 312 28 318 42"
                stroke="var(--accent-yellow)"
                stroke-width="2.6"
                stroke-linecap="round"
              />
            </svg>
          </div>
        </div>

        <!-- 3.2 Foreground Layer: Vertical Stepper & Centered Focus -->
        <div class="mobile-content-layer">
          <!-- Step Counter Badge -->
          <div class="mobile-counter-wrap">
            <span class="mobile-counter-pill eyebrow-text">
              0{{ activeIndex + 1 }} / 0{{ data.items.length }}
            </span>
          </div>

          <!-- Vertical Options Stack -->
          <div class="mobile-vertical-rail">
            <button
              v-for="(item, idx) in data.items"
              :key="item.id || idx"
              type="button"
              class="mobile-rail-node"
              :class="{
                'is-active': activeIndex === idx,
                'is-prev': idx < activeIndex,
                'is-next': idx > activeIndex,
              }"
              @click="selectItem(idx)"
            >
              <span class="mobile-node-idx font-body">0{{ idx + 1 }}</span>
              <span class="mobile-node-text font-display">{{
                item.title
              }}</span>
            </button>
          </div>

          <!-- Bottom Explanation Floating Card -->
          <transition name="fade-slide" mode="out-in">
            <div :key="activeItem?.id" class="mobile-explanation-card card">
              <span
                class="pill-outline eyebrow-text"
                :class="`text-${activeItem?.metadata?.accent || 'pink'}`"
              >
                <span
                  class="status-dot"
                  :class="`status-dot--${activeItem?.metadata?.accent || 'pink'}`"
                ></span>
                {{ activeItem?.badge || "CREDENTIAL" }}
              </span>

              <p class="mobile-desc-text font-body text-secondary">
                {{ activeItem?.description }}
              </p>

              <p
                v-if="data.body"
                class="mobile-quote-text font-display text-primary"
              >
                {{ data.body }}
              </p>
            </div>
          </transition>
        </div>
      </div>

      <!-- Footnote Colophon -->
      <footer class="editorial-footer">
        <p v-if="data.subtitle" class="caption-text text-secondary font-body">
          {{ data.subtitle }}
        </p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Section Canvas */
.editorial-trust-section {
  position: relative;
  background-color: var(--color-bg);
  min-height: auto;
  padding-block: var(--space-12) var(--space-16);
  overflow: hidden;
}

.editorial-shell {
  width: min(1300px, calc(100% - var(--space-6)));
  margin-inline: auto;
  box-sizing: border-box;
}

/* =============================================================================
   1. SECTION HEADING (Theme Baseline Pattern)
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
  word-break: break-word;
}

.section-description {
  max-width: 540px;
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

.header-squiggle-wrap {
  width: 140px;
}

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
  font-size: var(--text-base);
  letter-spacing: 0.26em;
  color: var(--accent-pink);
  line-height: var(--line-height-normal);
}

/* =============================================================================
   2. DESKTOP EXPERIENCE (≥ 1024px)
   ============================================================================= */
.desktop-rail-stage {
  position: relative;
  width: 100%;
  margin-block: var(--space-6);

  border-radius: var(--radius-lg);
  background-color: transparent;
  padding: var(--space-8);
  box-shadow: 0 6px 28px rgba(45, 39, 36, 0.03);
  box-sizing: border-box;
}

.desktop-stage-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
}

.desktop-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--space-2);
}

.step-counter-pill {
  font-size: var(--text-sm);
  font-weight: 700;
  padding: 3px 12px;
  background: rgba(222, 134, 152, 0.12);
  border-radius: var(--radius-pill);
}

/* Horizontal Track Rail */
.horizontal-rail-mask {
  width: 100%;
  overflow: hidden;
  padding-block: var(--space-4);
  position: relative;
}

.horizontal-rail-track {
  display: flex;
  align-items: baseline;
  gap: clamp(3rem, 6vw, 6rem);
  white-space: nowrap;
  will-change: transform;
}

.desktop-rail-item {
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-3);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 400ms cubic-bezier(0.16, 1, 0.3, 1);
}

.desktop-rail-item .rail-idx {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--accent-pink);
  opacity: 0.4;
  transition: opacity 300ms ease;
}

.desktop-rail-item .rail-name {
  font-size: clamp(2.2rem, 3.8vw, 3.6rem);
  color: var(--color-text-secondary);
  opacity: 0.28;
  letter-spacing: -0.01em;
  transition: all 400ms cubic-bezier(0.16, 1, 0.3, 1);
}

.desktop-rail-item.is-active .rail-idx {
  opacity: 1;
}

.desktop-rail-item.is-active .rail-name {
  color: var(--color-text);
  opacity: 1;
  transform: scale(1.05);
}

/* Lower Synced Grid */
.desktop-lower-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: var(--space-8);
  align-items: center;
}

.desktop-photo-frame {
  position: relative;
  width: 100%;
  height: 380px;
  border-radius: var(--radius-md);
}

.mag-scallop-crest {
  position: absolute;
  top: -24px;
  left: -20px;
  width: 160px;
  z-index: 4;
  pointer-events: none;
}

.mag-scallop {
  width: 100%;
  height: auto;
  display: block;
}

.desktop-artisan-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  box-shadow: 0 4px 18px rgba(45, 39, 36, 0.04);
}

.desktop-badge-tag {
  position: absolute;
  bottom: 14px;
  right: 14px;
  padding: 4px 12px;
  background: rgba(251, 248, 244, 0.9);
  backdrop-filter: blur(4px);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
}

.desktop-desc-frame {
  display: flex;
  flex-direction: column;
}

.desktop-desc-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.active-item-title {
  margin: 0;
  font-size: var(--text-2xl);
  line-height: var(--line-height-normal);
}

.active-item-description {
  margin: 0;
  font-size: var(--text-base);
  line-height: 1.65;
}

.desktop-quote-card {
  padding: var(--space-4);
  background-color: var(--color-surface);
  border-left: 3px solid var(--accent-yellow);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  margin-top: var(--space-2);
}

.quote-text {
  margin: 0;
  font-size: var(--text-sm);
  line-height: var(--line-height-normal);
}

/* =============================================================================
   3. MOBILE EXPERIENCE (< 1024px)
   ============================================================================= */
.mobile-rail-stage {
  position: relative;
  width: 100%;
  min-height: 600px;
  margin-block: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 6px 24px rgba(45, 39, 36, 0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Full-bleed background imagery */
.mobile-image-backdrop {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.mobile-bg-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.mobile-crest {
  top: 10px;
  right: 10px;
  left: auto;
  width: 130px;
}

/* Mobile Content Layer */
.mobile-content-layer {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-height: 580px;
  padding: var(--space-6) var(--space-4) var(--space-4);
  box-sizing: border-box;
}

.mobile-counter-wrap {
  margin-bottom: var(--space-2);
}

.mobile-counter-pill {
  padding: 4px 14px;
  background: rgba(251, 248, 244, 0.92);
  backdrop-filter: blur(6px);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  font-weight: 700;
  color: var(--accent-pink);
}

/* Vertical Rail Centered in View */
.mobile-vertical-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  margin-block: auto;
  width: 100%;
}

.mobile-rail-node {
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  width: 100%;
  padding: var(--space-1) var(--space-2);
  transition: all 350ms cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-node-idx {
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--accent-pink);
  opacity: 0.5;
}

.mobile-node-text {
  font-size: clamp(1.2rem, 4.5vw, 1.45rem);
  color: var(--color-text-secondary);
  opacity: 0.4;
  text-align: center;
  line-height: var(--line-height-normal);
  transition: all 350ms ease;
}

/* Prominent active center word */
.mobile-rail-node.is-active {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  background: rgba(251, 248, 244, 0.88);
  backdrop-filter: blur(6px);
  border: 1px solid var(--color-border);
  box-shadow: 0 4px 16px rgba(45, 39, 36, 0.08);
}

.mobile-rail-node.is-active .mobile-node-idx {
  opacity: 1;
}

.mobile-rail-node.is-active .mobile-node-text {
  opacity: 1;
  color: var(--color-text);
  font-size: clamp(1.4rem, 5.5vw, 1.85rem);
  font-weight: 700;
  transform: scale(1.04);
}

/* Bottom Explanation Floating Card */
.mobile-explanation-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-2);
  padding: var(--space-4);
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 6px 20px rgba(45, 39, 36, 0.06);
}

.mobile-desc-text {
  margin: 0;
  font-size: var(--text-xs);
  line-height: var(--line-height-normal);
}

.mobile-quote-text {
  margin: var(--space-1) 0 0;
  font-size: var(--text-xs);
  font-style: italic;
  color: var(--color-text-secondary);
}

/* Transitions */
.image-morph-enter-active,
.image-morph-leave-active {
  transition:
    opacity 400ms ease,
    transform 400ms ease;
}
.image-morph-enter-from {
  opacity: 0;
  transform: scale(0.97);
}
.image-morph-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition:
    opacity 320ms ease,
    transform 320ms ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Footnote Colophon */
.editorial-footer {
  text-align: center;
  padding-top: var(--space-4);
}

/* =============================================================================
   4. RESPONSIVE UTILITIES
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
}
</style>
