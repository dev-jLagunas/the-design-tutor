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
  // 1. Profile / Maker
  "about-profile": "/images/design02/design02-moe-main-pic.webp",
  "trust-license": "/images/design02/design02-moe-main-pic.webp",

  // 2. License / Certification Proof
  "about-license": "/images/design02/design02-sect03-img-1.webp",
  "trust-hygiene":
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",

  // 3. Sunny Room / Private Sanctuary
  "about-sanctuary": "/images/design02/design02-sect03-img-2.webp",
  "trust-paragel":
    "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop",

  // 4. Artisan Kodawari / Nuance Pigments
  "about-kodawari": "/images/design02/design02-sect03-img-3.webp",
};

const sectionRef = ref<HTMLElement | null>(null);
const desktopPinStageRef = ref<HTMLElement | null>(null);
const desktopRailRef = ref<HTMLElement | null>(null);

const mobilePinStageRef = ref<HTMLElement | null>(null);
const mobileTrackRef = ref<HTMLElement | null>(null);

const activeIndex = ref(0);

const activeItem = computed(
  () => props.data?.items?.[activeIndex.value] ?? props.data?.items?.[0],
);

const itemImage = (id?: string) =>
  trustImages[id || "about-profile"] ||
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop";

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
    // 1. Standard Header Reveal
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

    const itemsCount = props.data?.items?.length || 4;
    const mm = gsap.matchMedia();

    // 2. Desktop Synced Horizontal Title Rail (>= 1024px)
    mm.add("(min-width: 1024px)", () => {
      if (!desktopPinStageRef.value || !desktopRailRef.value) return;

      const totalShift = (itemsCount - 1) * 75;
      const pinDistance = itemsCount * 700;
      const animPortion = 0.75; // Matches duration of track translation

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: desktopPinStageRef.value,
          start: "top top+=60",
          end: `+=${pinDistance}`,
          pin: true,
          scrub: 0.35,
          onUpdate: (self: any) => {
            const animProgress = Math.min(self.progress / animPortion, 1);
            const step = Math.min(
              Math.floor(animProgress * (itemsCount - 1) + 0.35),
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
        duration: animPortion,
      }).to({}, { duration: 1 - animPortion });

      // Fade in the desktop scroll guide as the pin locks
      gsap.fromTo(
        ".desktop-scroll-hint",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: desktopPinStageRef.value,
            start: "top top+=70",
            toggleActions: "play reverse play reverse",
          },
        },
      );
    });

    // 3. Mobile & Tablet (< 1024px): Pinned Track without End-Gap Glitches
    mm.add("(max-width: 1023px)", () => {
      if (!mobilePinStageRef.value || !mobileTrackRef.value) return;

      const pinDistance = itemsCount * 440;

      gsap.to(mobileTrackRef.value, {
        xPercent: -100 * (itemsCount - 1),
        ease: "none",
        scrollTrigger: {
          trigger: mobilePinStageRef.value,
          start: "top top+=76",
          end: `+=${pinDistance}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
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
    });
  }, sectionRef.value);
};

const selectItem = (index: number) => {
  activeIndex.value = index;
};

// Fast-Skip: Jump straight to next section (Section 04)
const skipToNextSection = () => {
  if (typeof window === "undefined") return;
  const nextTarget = document.querySelector("#gallery");
  if (nextTarget) {
    nextTarget.scrollIntoView({ behavior: "smooth" });
  }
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
                  : data.subtitle || "JNEC1級資格保持・衛生管理士"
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

        <div class="heading-right-flank d-desktop-only">
          <div class="vertical-eyebrow-spine">
            <span class="vertical-eyebrow-text font-display vertical-text">
              {{ isEdu ? "ARTISAN PROFILE" : "技術資格・衛生規律" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. DESKTOP EXPERIENCE (>= 1024px)
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        ref="desktopPinStageRef"
        class="desktop-rail-stage d-desktop-only"
      >
        <div class="desktop-stage-inner">
          <div class="desktop-top-bar">
            <span class="step-counter-pill font-body text-muted">
              0{{ activeIndex + 1 }} / 0{{ data.items.length }}
            </span>
          </div>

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

          <div class="desktop-lower-grid">
            <div class="desktop-photo-frame">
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

            <div class="desktop-desc-frame">
              <transition name="fade-slide" mode="out-in">
                <div :key="activeItem?.id" class="desktop-desc-inner">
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

          <!-- Desktop Center Bottom Scroll Indicator -->
          <div class="desktop-scroll-guide-row">
            <button
              type="button"
              class="desktop-scroll-hint font-body"
              @click="skipToNextSection"
            >
              <span class="hint-text">下にスクロールして次へ</span>
              <Icon name="lucide:chevron-down" class="hint-arrow" />
            </button>
          </div>
        </div>
      </div>

      <!-- =====================================================================
           3. MOBILE & TABLET EXPERIENCE (< 1024px)
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        ref="mobilePinStageRef"
        class="mobile-horizontal-stage d-mobile-only"
      >
        <div class="mobile-slider-toolbar">
          <button
            type="button"
            class="mobile-skip-btn caption-text"
            @click="skipToNextSection"
          >
            <span>次へ進む</span>
            <Icon name="lucide:arrow-down" class="skip-icon" />
          </button>
        </div>

        <div class="mobile-slider-viewport">
          <div ref="mobileTrackRef" class="mobile-slider-track">
            <article
              v-for="(item, idx) in data.items"
              :key="item.id || idx"
              class="mobile-slider-card"
            >
              <div class="m-card-header">
                <span
                  class="pill-outline eyebrow-text"
                  :class="`text-${item.metadata?.accent || 'pink'}`"
                >
                  <span
                    class="status-dot"
                    :class="`status-dot--${item.metadata?.accent || 'pink'}`"
                  ></span>
                  {{ item.badge || "ABOUT MOE" }}
                </span>
                <span class="m-card-idx font-body">0{{ idx + 1 }}</span>
              </div>

              <div class="m-card-media-box">
                <img
                  :src="itemImage(item.id)"
                  :alt="item.title"
                  class="m-card-img"
                  loading="lazy"
                />
              </div>

              <div class="m-card-content-box">
                <span class="eyebrow-text text-muted m-card-sub">
                  {{ item.subtitle || "PHILOSOPHY" }}
                </span>

                <h3 class="m-card-title font-display text-primary">
                  {{ item.title }}
                </h3>

                <p class="m-card-desc font-body text-secondary">
                  {{ item.description }}
                </p>
              </div>
            </article>
          </div>
        </div>

        <div class="mobile-slider-dots" aria-hidden="true">
          <span
            v-for="(_, dotIdx) in data.items"
            :key="dotIdx"
            class="slider-dot"
            :class="{ 'is-active': activeIndex === dotIdx }"
          ></span>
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
  word-break: break-word;
}

.section-description {
  max-width: 540px;
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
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
   2. DESKTOP EXPERIENCE (>= 1024px)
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
  gap: var(--space-6);
  width: 100%;
}

.desktop-top-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: var(--space-2);
}

.step-counter-pill {
  font-size: var(--text-sm);
  font-weight: 700;
  padding: 3px 12px;
  border-radius: var(--radius-pill);
}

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
  padding: var(--space-2) 0;
  background-color: transparent;
  border: none;
  margin-top: var(--space-2);
}

.quote-text {
  margin: 0;
  font-size: var(--text-sm);
  line-height: var(--line-height-normal);
  color: var(--color-text-secondary);
}

/* Center Bottom Scroll Down Hint */
.desktop-scroll-guide-row {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: var(--space-2);
}

.desktop-scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 14px;
  border-radius: var(--radius-pill);
  background-color: var(--accent-yellow);
  backdrop-filter: blur(4px);
  border: 1px solid var(--color-border);
  color: var(--color-surface);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.desktop-scroll-hint:hover {
  background-color: #ffffff;
  color: var(--accent-pink);
  border-color: var(--accent-pink);
}

.hint-text {
  font-size: 11px;
  letter-spacing: 0.06em;
}

.hint-arrow {
  width: 12px;
  height: 12px;
  animation: gentle-bob 1.8s ease-in-out infinite;
}

@keyframes gentle-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(3px);
  }
}

/* =============================================================================
   3. MOBILE & TABLET HORIZONTAL EXPERIENCE (< 1024px)
   ============================================================================= */
.mobile-horizontal-stage {
  position: relative;
  width: 100%;
  margin-block: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  box-sizing: border-box;
}

.mobile-slider-toolbar {
  width: 100%;
  max-width: 600px;
  margin-inline: auto;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding-inline: var(--space-1);
  box-sizing: border-box;
}

.mobile-skip-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 3px 10px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.mobile-skip-btn:hover {
  border-color: var(--accent-pink);
  color: var(--accent-pink);
}

.skip-icon {
  width: 12px;
  height: 12px;
}

.mobile-slider-viewport {
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-sizing: border-box;
}

.mobile-slider-track {
  display: flex;
  width: 100%;
  will-change: transform;
}

.mobile-slider-card {
  flex: 0 0 100%;
  width: 100%;
  min-height: calc(82vh - 110px);
  max-height: calc(88dvh - 110px);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  box-sizing: border-box;
  box-shadow: 0 6px 24px rgba(45, 39, 36, 0.04);
}

.m-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}

.m-card-idx {
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--accent-pink);
}

.m-card-media-box {
  width: 100%;
  height: 220px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
}

.m-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.m-card-content-box {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex: 1;
  overflow-y: auto;
  padding-top: var(--space-1);
}

.m-card-sub {
  font-size: 10px;
}

.m-card-title {
  margin: 0;
  font-size: clamp(1.2rem, 4.2vw, 1.45rem);
  line-height: var(--line-height-normal);
  color: var(--color-text);
}

.m-card-desc {
  margin: 0;
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--color-text-secondary);
}

.mobile-slider-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding-top: var(--space-1);
}

.slider-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-border-strong);
  transition: all var(--transition-smooth);
}

.slider-dot.is-active {
  width: 18px;
  border-radius: var(--radius-pill);
  background-color: var(--accent-pink);
}

/* Footnote Colophon */
.editorial-footer {
  text-align: center;
  padding-top: var(--space-4);
}

/* =============================================================================
   4. RESPONSIVE UTILITIES & TABLET SCALING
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

@media (min-width: 640px) and (max-width: 1023px) {
  .m-card-media-box {
    height: 320px;
  }

  .mobile-slider-card {
    min-height: 580px;
    max-height: 640px;
    padding: var(--space-6);
  }

  .m-card-title {
    font-size: var(--text-xl);
  }

  .m-card-desc {
    font-size: var(--text-sm);
  }
}

@media (max-height: 700px) and (max-width: 639px) {
  .m-card-media-box {
    height: 160px;
  }
}
</style>
