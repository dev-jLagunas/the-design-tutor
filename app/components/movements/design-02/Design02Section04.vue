<!-- components/movements/design-02/Design02Section04.vue -->
<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import type { UniversalItem, UniversalSectionBlock } from "~/types/schema";

interface Props {
  data?: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  data: () =>
    ({
      id: "gallery",
      title: "",
      items: [],
    }) as unknown as UniversalSectionBlock,
  isEdu: false,
});

const sectionRef = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const modalItem = ref<UniversalItem | null>(null);

const activeItem = computed(
  () => props.data?.items?.[activeIndex.value] ?? props.data?.items?.[0],
);

const resolveItemImage = (item?: UniversalItem) => {
  if (!item) return "";
  return (
    (item.metadata?.image as string) ||
    (typeof item.media === "string" ? item.media : item.media?.src) ||
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=900&auto=format&fit=crop"
  );
};

const selectItem = (index: number) => {
  if (activeIndex.value === index) return;
  activeIndex.value = index;

  if (gsap && sectionRef.value) {
    const stageEl = sectionRef.value.querySelector(".focal-stage-inner");
    if (stageEl) {
      gsap.fromTo(
        stageEl,
        { opacity: 0.5, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
      );
    }
  }
};

const openModal = (item: UniversalItem) => {
  modalItem.value = item;
};

const closeModal = () => {
  modalItem.value = null;
};

let gsap: any = null;
let gsapCtx: any = null;

const initAnimations = async () => {
  if (import.meta.server || !sectionRef.value) return;

  const [gsapModule, scrollModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();

  gsapCtx = gsap.context(() => {
    // 1. Scoped Header Entrance
    const headerItems = sectionRef.value?.querySelectorAll(
      ".scoped-eyebrow, .scoped-title, .scoped-squiggle, .scoped-description, .scoped-vertical",
    );

    if (headerItems && headerItems.length > 0) {
      gsap.fromTo(
        headerItems,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.value?.querySelector(".editorial-heading"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }

    // 2. Scoped Interactive Stage Entrance
    const stage = sectionRef.value?.querySelector(".archive-experience-grid");
    if (stage) {
      gsap.fromTo(
        stage,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }
  }, sectionRef.value);
};

watch(
  () => [props.data, props.isEdu],
  () => initAnimations(),
  { deep: true },
);

onMounted(initAnimations);
onBeforeUnmount(() => {
  gsapCtx?.revert();
  closeModal();
});
</script>

<template>
  <section
    v-if="data"
    ref="sectionRef"
    :id="data.id || 'gallery'"
    class="editorial-archive-section"
  >
    <div class="editorial-shell">
      <!-- =====================================================================
           1. STANDARDIZED SECTION HEADER (Matches Section 01 - 03)
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow scoped-eyebrow">
              <span>{{
                isEdu ? "APPLICATION RULES" : data.badge || "8 SELECTED WORKS"
              }}</span>
            </span>
          </div>

          <h2 class="section-title font-display scoped-title">
            <span>{{ data.title }}</span>
          </h2>

          <div class="header-squiggle-wrap scoped-squiggle" aria-hidden="true">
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
            class="section-description font-body text-secondary scoped-description"
          >
            {{ data.description }}
          </p>
        </div>

        <div class="heading-right-flank d-desktop-only">
          <div class="vertical-eyebrow-spine">
            <span
              class="vertical-eyebrow-text font-display vertical-text scoped-vertical"
            >
              {{ isEdu ? "APPLICATION RULES" : "意匠帖・作品録" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2A. DESKTOP EXPERIENCE (>= 768px): 2-Column Split
           Left: Active Spotlight | Right: 8-Piece Selection Matrix
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        class="archive-experience-grid d-desktop-only"
      >
        <!-- Left Column: Focal Spotlight Stage -->
        <div class="focal-stage-column">
          <div class="focal-stage-inner">
            <div class="focal-top-meta">
              <span
                class="pill-outline eyebrow-text"
                :class="`text-${activeItem?.metadata?.accent || 'pink'}`"
              >
                <span
                  class="status-dot"
                  :class="`status-dot--${activeItem?.metadata?.accent || 'pink'}`"
                ></span>
                {{
                  activeItem?.badge ||
                  (activeItem?.metadata?.course as string) ||
                  "SELECTED WORK"
                }}
              </span>

              <span class="step-indicator font-body text-pink">
                0{{ activeIndex + 1 }} / 0{{ data.items.length }}
              </span>
            </div>

            <!-- Spotlight Visual Frame -->
            <div class="focal-media-frame">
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

              <img
                :src="resolveItemImage(activeItem)"
                :alt="activeItem?.title"
                class="focal-img"
                loading="lazy"
              />

              <button
                type="button"
                class="focal-inspect-btn"
                aria-label="Expand image"
                @click="openModal(activeItem)"
              >
                <Icon name="lucide:maximize-2" class="inspect-icon" />
                <span class="caption-text">拡大表示</span>
              </button>
            </div>

            <!-- Spotlight Content -->
            <div class="focal-details-block">
              <div class="focal-eyebrow-row">
                <span class="eyebrow-text text-muted">
                  {{ activeItem?.subtitle || `STYLE 0${activeIndex + 1}` }}
                </span>
                <span v-if="activeItem?.status" class="badge-chip font-body">
                  {{ activeItem?.status }}
                </span>
              </div>

              <h3 class="focal-title font-display text-primary">
                {{ activeItem?.title }}
              </h3>

              <div class="accent-line-wrap" aria-hidden="true">
                <svg
                  viewBox="0 0 160 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="organic-squiggle"
                  :class="`organic-squiggle--${activeItem?.metadata?.accent || 'pink'}`"
                >
                  <path
                    d="M2 7C22 1 42 12 62 6C82 1 102 12 122 6C142 1 152 9 158 6"
                  />
                </svg>
              </div>

              <p
                v-if="activeItem?.description"
                class="focal-description font-body text-secondary"
              >
                {{ activeItem?.description }}
              </p>

              <!-- Educational Features Breakdown -->
              <ul
                v-if="activeItem?.features?.length"
                class="focal-features-list font-body caption-text"
              >
                <li v-for="(feat, fIdx) in activeItem.features" :key="fIdx">
                  <Icon name="lucide:check" class="check-icon" />
                  <span>{{ feat }}</span>
                </li>
              </ul>

              <!-- LINE CTA Action -->
              <div class="focal-action-bar">
                <a
                  v-if="data.primaryAction"
                  :href="data.primaryAction.href"
                  class="btn-pink-soft"
                >
                  <span>{{ data.primaryAction.label }}</span>
                  <Icon name="lucide:arrow-right" class="cta-arrow" />
                </a>

                <span
                  v-if="activeItem?.metadata?.course"
                  class="course-indicator caption-text text-muted font-body"
                >
                  コース: {{ activeItem?.metadata?.course }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: 8-Card Selection Matrix -->
        <div class="matrix-selection-column">
          <div class="matrix-header">
            <span class="eyebrow-text text-muted"
              >ARCHIVE COLLECTION // 全8選</span
            >
          </div>

          <div class="matrix-grid">
            <button
              v-for="(item, idx) in data.items"
              :key="item.id || idx"
              type="button"
              class="matrix-item-card"
              :class="{ 'is-active': activeIndex === idx }"
              :aria-pressed="activeIndex === idx"
              @click="selectItem(idx)"
            >
              <div class="matrix-thumb-wrap">
                <img
                  :src="resolveItemImage(item)"
                  :alt="item.title"
                  class="matrix-thumb-img"
                  loading="lazy"
                />
                <span class="matrix-idx-pill font-body">0{{ idx + 1 }}</span>
              </div>

              <div class="matrix-text-wrap">
                <span class="matrix-item-title font-display text-primary">
                  {{ item.title }}
                </span>
                <span class="matrix-item-sub caption-text text-muted">
                  {{ item.subtitle || (item.metadata?.course as string) }}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- =====================================================================
           2B. MOBILE EXPERIENCE (< 768px)
           Compact Multi-Column Grid (2-3 Cols) with Tap-to-Inspect
           ===================================================================== -->
      <div
        v-if="data.items?.length"
        class="mobile-compact-gallery d-mobile-only"
      >
        <article
          v-for="(item, idx) in data.items"
          :key="item.id || idx"
          class="mobile-look-tile"
          @click="openModal(item)"
        >
          <div class="mobile-tile-media">
            <img
              :src="resolveItemImage(item)"
              :alt="item.title"
              class="mobile-tile-img"
              loading="lazy"
            />
            <span class="mobile-tile-idx font-body">0{{ idx + 1 }}</span>
            <div class="mobile-zoom-indicator">
              <Icon name="lucide:zoom-in" class="mobile-zoom-icon" />
            </div>
          </div>

          <div class="mobile-tile-info">
            <span
              class="mobile-tile-tag eyebrow-text"
              :class="`text-${item.metadata?.accent || 'pink'}`"
            >
              {{ item.badge || `STYLE 0${idx + 1}` }}
            </span>
            <h4 class="mobile-tile-title font-display text-primary">
              {{ item.title }}
            </h4>
          </div>
        </article>
      </div>

      <!-- =====================================================================
           3. LIGHTBOX MODAL
           ===================================================================== -->
      <Teleport to="body">
        <Transition name="modal-fade">
          <div
            v-if="modalItem"
            class="archive-lightbox-scrim"
            role="dialog"
            aria-modal="true"
            @click.self="closeModal"
          >
            <div class="lightbox-dialog-shell">
              <button
                type="button"
                class="lightbox-close-btn"
                aria-label="Close modal"
                @click="closeModal"
              >
                <Icon name="lucide:x" class="close-icon" />
              </button>

              <div class="lightbox-inner-grid">
                <!-- Large Image Canvas -->
                <div class="lightbox-image-box">
                  <img
                    :src="resolveItemImage(modalItem)"
                    :alt="modalItem.title"
                    class="lightbox-full-img"
                  />
                </div>

                <!-- Structured Detail Column -->
                <div class="lightbox-detail-box">
                  <div class="modal-meta-top">
                    <span
                      class="pill-outline eyebrow-text"
                      :class="`text-${modalItem.metadata?.accent || 'pink'}`"
                    >
                      <span
                        class="status-dot"
                        :class="`status-dot--${modalItem.metadata?.accent || 'pink'}`"
                      ></span>
                      {{ modalItem.subtitle || "NAIL DETAIL" }}
                    </span>
                    <span v-if="modalItem.status" class="badge-chip font-body">
                      {{ modalItem.status }}
                    </span>
                  </div>

                  <h3 class="modal-main-title font-display text-primary">
                    {{ modalItem.title }}
                  </h3>

                  <div class="accent-line-wrap" aria-hidden="true">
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
                    v-if="modalItem.description"
                    class="modal-main-desc font-body text-secondary"
                  >
                    {{ modalItem.description }}
                  </p>

                  <ul
                    v-if="modalItem.features?.length"
                    class="modal-features-list font-body caption-text"
                  >
                    <li v-for="(feat, fIdx) in modalItem.features" :key="fIdx">
                      <Icon name="lucide:check" class="check-icon" />
                      <span>{{ feat }}</span>
                    </li>
                  </ul>

                  <div class="modal-action-footer">
                    <a
                      v-if="data.primaryAction"
                      :href="data.primaryAction.href"
                      class="btn-pink-soft full-width-mobile"
                      @click="closeModal"
                    >
                      <span>{{ data.primaryAction.label }}</span>
                      <Icon name="lucide:arrow-right" class="modal-cta-icon" />
                    </a>

                    <span
                      v-if="modalItem.metadata?.course"
                      class="caption-text text-muted font-body"
                    >
                      コース: {{ modalItem.metadata.course }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>

      <!-- Footnote Colophon -->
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

/* Section Container */
.editorial-archive-section {
  position: relative;
  background-color: transparent;
  padding-block: var(--space-12) var(--space-16);
  box-sizing: border-box;
}

.editorial-shell {
  width: min(1300px, calc(100% - var(--space-6)));
  margin-inline: auto;
  box-sizing: border-box;
}

/* =============================================================================
   1. SECTION HEADING (Standard Pattern)
   ============================================================================= */
.editorial-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-8);
  padding-bottom: var(--space-8);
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
  color: var(--color-card);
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
   2A. DESKTOP EXPERIENCE: 2-COLUMN SPLIT
   ============================================================================= */
.archive-experience-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

/* Left Column: Spotlight Stage */
.focal-stage-column {
  position: sticky;
  top: 92px;
}

.focal-stage-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: transparent;
  box-shadow: 0 4px 20px rgba(45, 39, 36, 0.02);
}

.focal-top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.step-indicator {
  font-size: var(--text-sm);
  font-weight: 700;
  padding: 3px 12px;
  border-radius: var(--radius-pill);
  background: rgba(222, 134, 152, 0.12);
}

.focal-media-frame {
  position: relative;
  width: 100%;
  height: 420px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  overflow: visible;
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

.focal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: var(--radius-md);
  display: block;
}

.focal-inspect-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  background: rgba(251, 248, 244, 0.94);
  backdrop-filter: blur(4px);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.focal-inspect-btn:hover {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
}

.inspect-icon {
  width: 14px;
  height: 14px;
}

.focal-details-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-top: var(--space-2);
}

.focal-eyebrow-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.focal-title {
  margin: 0;
  font-size: clamp(1.8rem, 2.5vw, 2.4rem);
  line-height: var(--line-height-normal);
}

.accent-line-wrap {
  width: 120px;
  margin-block: var(--space-1);
}

.focal-description {
  margin: var(--space-1) 0 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

.focal-features-list {
  list-style: none;
  margin: var(--space-2) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.focal-features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
}

.check-icon {
  width: 13px;
  height: 13px;
  color: var(--accent-pink);
  flex-shrink: 0;
}

.focal-action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-2);
}

.cta-arrow {
  width: 14px;
  height: 14px;
}

/* Right Column: 8-Piece Selection Matrix */
.matrix-selection-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.matrix-header {
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
}

.matrix-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.matrix-item-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: left;
  transition: all var(--transition-smooth);
}

.matrix-item-card:hover {
  border-color: var(--color-border-strong);
  background-color: rgba(222, 134, 152, 0.05);
  transform: translateY(-2px);
}

.matrix-item-card.is-active {
  border-color: var(--accent-pink);
  background-color: rgba(222, 134, 152, 0.08);
}

.matrix-thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background-color: var(--color-surface);
}

.matrix-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.matrix-idx-pill {
  position: absolute;
  top: 6px;
  left: 6px;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  background: rgba(251, 248, 244, 0.92);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.matrix-text-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.matrix-item-title {
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.35;
}

.matrix-item-sub {
  font-size: 11px;
}

/* =============================================================================
   2B. MOBILE EXPERIENCE (< 768px): Compact Multi-Column Grid
   ============================================================================= */
.mobile-compact-gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

@media (min-width: 425px) and (max-width: 767px) {
  .mobile-compact-gallery {
    grid-template-columns: repeat(3, 1fr);
  }
}

.mobile-look-tile {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-2);
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.mobile-tile-media {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-xs);
  overflow: hidden;
  background-color: var(--color-surface);
}

.mobile-tile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.mobile-tile-idx {
  position: absolute;
  top: 4px;
  left: 4px;
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  background: rgba(251, 248, 244, 0.9);
  border-radius: var(--radius-pill);
  color: var(--color-text);
}

.mobile-zoom-indicator {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(251, 248, 244, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text);
}

.mobile-zoom-icon {
  width: 12px;
  height: 12px;
}

.mobile-tile-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mobile-tile-tag {
  font-size: 10px;
}

.mobile-tile-title {
  margin: 0;
  font-size: var(--text-xs);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* =============================================================================
   3. LIGHTBOX MODAL
   ============================================================================= */
.archive-lightbox-scrim {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(45, 39, 36, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  box-sizing: border-box;
}

.lightbox-dialog-shell {
  position: relative;
  width: min(860px, 100%);
  max-height: 90vh;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg);
  box-shadow: 0 16px 40px rgba(45, 39, 36, 0.18);
  overflow-y: auto;
  padding: var(--space-6);
  box-sizing: border-box;
}

.lightbox-close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all var(--transition-smooth);
}

.lightbox-close-btn:hover {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
}

.close-icon {
  width: 18px;
  height: 18px;
}

.lightbox-inner-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: var(--space-6);
  align-items: center;
}

.lightbox-image-box {
  width: 100%;
  max-height: 60vh;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  overflow: hidden;
}

.lightbox-full-img {
  width: 100%;
  height: 100%;
  max-height: 60vh;
  object-fit: cover;
  object-position: center;
  display: block;
}

.lightbox-detail-box {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.modal-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-main-title {
  margin: 0;
  font-size: var(--text-2xl);
  line-height: var(--line-height-normal);
}

.modal-main-desc {
  margin: 0;
  font-size: var(--text-sm);
  line-height: var(--line-height-normal);
}

.modal-features-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.modal-features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-action-footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-2);
}

.modal-cta-icon {
  width: 14px;
  height: 14px;
}

/* Transitions */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 220ms ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* Footer Colophon */
.editorial-footer {
  text-align: center;
  padding-top: var(--space-8);
}

/* =============================================================================
   4. RESPONSIVE BREAKPOINTS
   ============================================================================= */
@media (min-width: 768px) {
  .d-desktop-only {
    display: grid !important;
  }
  .d-mobile-only {
    display: none !important;
  }
}

@media (max-width: 767px) {
  .d-desktop-only {
    display: none !important;
  }
  .d-mobile-only {
    display: grid !important;
  }

  .lightbox-inner-grid {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .lightbox-dialog-shell {
    padding: var(--space-4);
  }

  .full-width-mobile {
    width: 100%;
  }
}
</style>
