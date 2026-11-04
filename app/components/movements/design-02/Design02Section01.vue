<!-- components/movements/design-02/Design02Section01.vue -->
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

const serviceImages: Record<string, string> = {
  care: "/images/design02/design02-sect01-img01.png",
  single: "/images/design02/design02-sect01-img02.png",
  nuance: "/images/design02/design02-sect01-img03.png",
  "off-repair": "/images/design02/design02-sect01-img04.png",
  canvas:
    "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop",
  geometry:
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop",
  chroma:
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
  "ma-space":
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=800&auto=format&fit=crop",
};

const sectionRef = ref<HTMLElement | null>(null);
const selectorNavRef = ref<HTMLElement | null>(null);
const cardTargetRef = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const isCardInFocus = ref(false);

const activeItem = computed(
  () => props.data.items?.[activeIndex.value] ?? props.data.items?.[0],
);

const itemImage = (id?: string) =>
  serviceImages[id || "care"] || serviceImages.care;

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
    // 1. Header Entrance: Clean vertical float-in that re-triggers on every scroll pass
    gsap.fromTo(
      [
        ".section-eyebrow",
        ".section-title",
        ".section-description",
        ".vertical-eyebrow-text",
      ],
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".editorial-heading",
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      },
    );

    // 2. Interactive Selector Tabs: Soft stagger slide from left
    gsap.fromTo(
      ".selector-item",
      { x: -16, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".service-selector",
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      },
    );

    // 3. Service Feature Card: Subtle scale-up with upward lift
    gsap.fromTo(
      ".service-feature",
      { y: 30, scale: 0.98, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".service-feature",
          start: "top 82%",
          toggleActions: "play reverse play reverse",
        },
      },
    );
  }, sectionRef.value);
};

// Hover/Focus only switches the active card data without scrolling
const selectItem = (index: number) => {
  activeIndex.value = index;
};

// Explicit Click triggers selection AND smoothly scrolls into view on screens < 1024px
const handleItemClick = (index: number) => {
  activeIndex.value = index;

  if (typeof window !== "undefined" && window.innerWidth < 1024) {
    nextTick(() => {
      if (cardTargetRef.value) {
        isCardInFocus.value = true;
        cardTargetRef.value.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
};

// Back to options button for mobile/tablet (< 1024px)
const returnToOptions = () => {
  isCardInFocus.value = false;
  if (typeof window !== "undefined" && selectorNavRef.value) {
    selectorNavRef.value.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Scroll to Booking Section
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

onMounted(initAnimations);
onBeforeUnmount(() => gsapCtx?.revert());
</script>

<template>
  <section
    ref="sectionRef"
    :id="data.id || 'services'"
    class="editorial-services"
  >
    <div class="editorial-shell">
      <!-- =====================================================================
           1. SECTION HEADING: YELLOW PILL HEADER & RIGHT-ALIGNED VERTICAL ACCENT
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow">
              <span>{{
                isEdu ? "FLAT-RATE SPEC" : "全メニュー甘皮ケア・税込"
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

        <!-- Pink Vertical Japanese Eyebrow Spine (Right Flank) -->
        <div class="heading-right-flank">
          <div class="vertical-eyebrow-spine">
            <span class="vertical-eyebrow-text font-display vertical-text">
              {{ isEdu ? "CURRICULUM SPEC" : "施術帖・料金" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. INTERACTIVE SERVICE EXPERIENCE (TABS + ACCORDING DETAIL)
           ===================================================================== -->
      <div v-if="data.items?.length" class="service-experience">
        <!-- Interactive Vertical Selector Tabs -->
        <nav
          ref="selectorNavRef"
          class="service-selector"
          aria-label="Choose a service"
        >
          <div class="selector-header">
            <span class="eyebrow-text text-muted">{{
              isEdu ? "PILLARS" : "メニュー"
            }}</span>
            <span class="caption-text text-muted">
              0{{ activeIndex + 1 }} / 0{{ data.items.length }}
            </span>
          </div>

          <button
            v-for="(item, idx) in data.items"
            :key="item.id || idx"
            type="button"
            class="selector-item"
            :class="{ 'is-active': activeIndex === idx }"
            :aria-pressed="activeIndex === idx"
            @mouseenter="selectItem(idx)"
            @focus="selectItem(idx)"
            @click="handleItemClick(idx)"
          >
            <span class="selector-number font-body">0{{ idx + 1 }}</span>
            <div class="selector-label">
              <span class="selector-title font-display text-primary">
                {{ item.title }}
              </span>
            </div>
            <Icon name="lucide:arrow-right" class="selector-arrow" />
          </button>
        </nav>

        <!-- Service Showcase Card -->
        <article
          ref="cardTargetRef"
          v-if="activeItem"
          :key="activeItem.id || activeIndex"
          class="service-feature"
        >
          <!-- Structured Image Container with Crest Motif -->
          <div class="feature-image-wrap">
            <img
              :src="itemImage(activeItem.id)"
              :alt="activeItem.title"
              class="feature-image"
              loading="lazy"
            />

            <span v-if="activeItem.badge" class="image-badge-tag font-body">
              {{ activeItem.badge }}
            </span>

            <!-- Floating Return Button: < 1024px Viewports Only -->
            <button
              v-if="isCardInFocus"
              type="button"
              class="mobile-back-chip font-body caption-text"
              aria-label="Return to menu options"
              @click.stop="returnToOptions"
            >
              <Icon name="lucide:arrow-left" class="back-icon" />
              <span>一覧に戻る</span>
            </button>
          </div>

          <!-- Feature Content Body -->
          <div class="feature-content">
            <div class="feature-title-row">
              <div class="title-meta-wrap">
                <h3 class="feature-title font-display text-primary">
                  {{ activeItem.title }}
                </h3>
              </div>

              <div class="feature-price-wrap">
                <span class="price-value font-display text-primary">
                  {{ activeItem.metadata?.currency || "¥"
                  }}{{
                    typeof activeItem.price === "number"
                      ? activeItem.price.toLocaleString()
                      : activeItem.price
                  }}
                </span>
                <span class="price-sub font-body caption-text text-muted">
                  税込 /
                  {{ activeItem.status || activeItem.metadata?.duration }}
                </span>
              </div>
            </div>

            <p
              v-if="activeItem.description"
              class="feature-description font-body text-secondary"
            >
              {{ activeItem.description }}
            </p>

            <!-- Checklist with Minimalist Bullets/Dots -->
            <div v-if="activeItem.features?.length" class="feature-includes">
              <span class="includes-label eyebrow-text text-muted">
                コースに含まれるケア内容
              </span>
              <ul class="includes-list font-body caption-text">
                <li v-for="(feat, fIdx) in activeItem.features" :key="fIdx">
                  <span class="feature-dot" aria-hidden="true"></span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <!-- Action Prompt -->
            <div class="feature-bottom">
              <a
                :href="'#booking'"
                class="btn-pink-soft full-width-mobile"
                @click.prevent="scrollToBooking('#booking')"
              >
                <span>{{ activeItem.title }} を予約</span>
                <Icon name="lucide:arrow-right" class="cta-arrow" />
              </a>
              <p
                v-if="activeItem.body"
                class="feature-note caption-text text-muted font-body"
              >
                {{ activeItem.body }}
              </p>
            </div>
          </div>
        </article>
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

/* Section Container Canvas */
.editorial-services {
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
   1. SECTION HEADING WITH RIGHT-ALIGNED VERTICAL JAPANESE SPINE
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

/* Accent Yellow Eyebrow Header Pill */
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
  font-size: clamp(1.6rem, 3.2vw, 2.6rem);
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

/* Right-Hand Vertical Japanese Eyebrow Spine */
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
  font-size: var(--text-xl);
  letter-spacing: 0.26em;
  color: var(--accent-pink);
  line-height: var(--line-height-normal);
}

/* =============================================================================
   2. SERVICE EXPERIENCE GRID
   ============================================================================= */
.service-experience {
  display: grid;
  grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.6fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
  padding-block: var(--space-6);
  width: 100%;
}

/* Selector Tabs */
.service-selector {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
  box-sizing: border-box;
}

.selector-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--space-3);
}

.selector-item {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) 16px;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  padding: var(--space-3) var(--space-3);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  transition: all var(--transition-smooth);
}

.selector-item:hover,
.selector-item.is-active {
  background-color: rgba(222, 134, 152, 0.14);
  border-color: var(--color-border);
}

@media (min-width: 1024px) {
  .selector-item:hover,
  .selector-item.is-active {
    transform: translateX(4px);
  }
}

.selector-number {
  color: var(--accent-pink);
  font-size: var(--text-xs);
  font-weight: 700;
}

.selector-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.selector-title {
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.selector-arrow {
  width: 14px;
  height: 14px;
  color: var(--accent-pink);
  opacity: 0;
  transform: translateX(-4px);
  transition: all var(--transition-smooth);
}

.selector-item:hover .selector-arrow,
.selector-item.is-active .selector-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* =============================================================================
   3. SERVICE FEATURE CARD
   ============================================================================= */
.service-feature {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: var(--space-6);
  padding: var(--space-6);
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px rgba(45, 39, 36, 0.02);
  scroll-margin-top: 100px;
  box-sizing: border-box;
  width: 100%;
}

/* Image Container */
.feature-image-wrap {
  position: relative;
  width: 100%;
  height: 380px;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
}

.feature-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius-md);
  display: block;
}

.image-badge-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 3px 8px;
  backdrop-filter: blur(4px);
  background-color: var(--accent-yellow);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  font-size: var(--text-sm);
  color: var(--color-surface);
}

/* Mobile Return-to-Options Floating Button (< 1024px) */
.mobile-back-chip {
  display: none;
  position: absolute;
  top: 12px;
  right: 12px;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  background: rgba(251, 248, 244, 0.92);
  backdrop-filter: blur(4px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  color: var(--color-text);
  cursor: pointer;
  z-index: 5;
  transition: all var(--transition-smooth);
}

.mobile-back-chip:hover {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
}

.back-icon {
  width: 13px;
  height: 13px;
}

/* Feature Details Column */
.feature-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  min-width: 0;
}

.feature-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
  padding-bottom: var(--space-2);
}

.title-meta-wrap {
  min-width: 0;
}

.feature-title {
  margin: 0;
  font-size: var(--text-2xl);
  line-height: var(--line-height-normal);
  word-break: break-word;
}

.feature-price-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
}

.price-value {
  font-size: var(--text-2xl);
  line-height: 1;
}

.price-sub {
  margin-top: 4px;
}

.feature-description {
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

.feature-includes {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.includes-label {
  font-size: var(--text-xs);
}

.includes-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.includes-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
  font-size: var(--text-sm);
}

/* Minimalist Dot/Bullet Point (replacing checkmark) */
.feature-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--accent-pink);
  flex-shrink: 0;
}

.feature-bottom {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: auto;
}

.cta-arrow {
  width: 14px;
  height: 14px;
}

/* Footnote Notice */
.editorial-footer {
  text-align: center;
  padding-top: var(--space-4);
}

/* =============================================================================
   RESPONSIVE DESIGN SYSTEM
   ============================================================================= */
@media (min-width: 1024px) {
  .feature-image-wrap {
    overflow: visible;
  }
}

@media (max-width: 1023px) {
  .mobile-back-chip {
    display: inline-flex;
  }

  .service-experience {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }

  .service-selector {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-2);
  }

  .selector-header {
    grid-column: 1 / -1;
  }

  .service-feature {
    grid-template-columns: 1fr;
    padding: var(--space-4);
  }

  .feature-image-wrap {
    height: 220px;
    max-height: 220px;
  }

  .full-width-mobile {
    width: 100%;
  }
}

@media (max-width: 639px) {
  .editorial-shell {
    padding-inline: 0.5rem;
  }

  .heading-right-flank {
    display: none;
  }

  .service-selector {
    grid-template-columns: 1fr;
  }

  .feature-title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }

  .feature-price-wrap {
    align-items: flex-start;
  }

  .service-feature {
    padding: var(--space-3);
  }
}

@media (min-width: 640px) {
  .editorial-shell {
    padding-inline: 1.5rem;
  }
}
</style>
