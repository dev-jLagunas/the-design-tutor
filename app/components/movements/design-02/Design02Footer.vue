<!-- components/movements/design-02/Design02Footer.vue -->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

interface FooterBrand {
  title: string;
  subtitle: string;
  tagline: string;
}

interface FooterNavLink {
  label: string;
  href: string;
}

interface FooterSalonInfo {
  location: string;
  access: string;
  hours: string;
  credentials: string;
}

interface FooterCitation {
  source: string;
  note: string;
}

interface FooterPayload {
  id: string;
  brand: FooterBrand;
  navigation: FooterNavLink[];
  salonInfo?: FooterSalonInfo;
  curriculumRecap?: string[];
  citations?: FooterCitation[];
  actions: {
    primary: {
      label: string;
      href: string;
    };
    backToTop: {
      label: string;
      href: string;
    };
  };
  copyright: string;
}

interface Props {
  data: FooterPayload;
  isEdu?: boolean;
}

const props = defineProps<Props>();

const footerRef = ref<HTMLElement | null>(null);

let gsap: any = null;
let gsapCtx: any = null;

const scrollToTarget = (href: string) => {
  if (typeof window === "undefined") return;

  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
      return;
    }
    if (href === "#hero" || href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", " ");
      return;
    }
  }

  window.location.href = href;
};

const initAnimations = async () => {
  if (import.meta.server || !footerRef.value) return;

  const [gsapModule, scrollModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();

  gsapCtx = gsap.context(() => {
    // Elegant upward reveal triggered as the footer enters the viewport
    gsap.from(".footer-stagger-item", {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: footerRef.value,
        start: "top 92%",
        toggleActions: "play none none none",
      },
    });
  }, footerRef.value);
};

watch(
  () => [props.data, props.isEdu],
  () => initAnimations(),
  { deep: true },
);

onMounted(initAnimations);
onBeforeUnmount(() => {
  gsapCtx?.revert();
});
</script>

<template>
  <footer
    ref="footerRef"
    :id="data.id || 'footer'"
    class="editorial-footer-section"
  >
    <div class="editorial-shell">
      <!-- Top Decorative Boundary -->
      <div class="footer-top-rule footer-stagger-item" aria-hidden="true"></div>

      <!-- Main Footer Grid -->
      <div class="footer-content-grid">
        <!-- 1. Brand Identity Column -->
        <div class="footer-brand-col footer-stagger-item">
          <div class="brand-signature-wrap">
            <h2 class="brand-title font-display text-primary">
              {{ data.brand.title }}
            </h2>
            <!-- Signature Pink Accent Underline -->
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

          <p class="brand-subtitle font-body text-secondary">
            {{ data.brand.subtitle }}
          </p>

          <p class="brand-tagline font-body text-muted caption-text">
            {{ data.brand.tagline }}
          </p>
        </div>

        <!-- 2. Internal Quick Jump Navigation -->
        <nav
          class="footer-nav-col footer-stagger-item"
          aria-label="Footer navigation"
        >
          <span class="eyebrow-text text-muted nav-heading">
            {{ isEdu ? "CURRICULUM SPEC" : "目録・各章" }}
          </span>

          <ul class="footer-nav-list font-body">
            <li v-for="(item, idx) in data.navigation" :key="idx">
              <a
                :href="item.href"
                class="footer-nav-link text-secondary"
                @click.prevent="scrollToTarget(item.href)"
              >
                <span>{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- 3. Dynamic Center Column: Salon Details (Live) OR Curriculum Recap (Edu) -->
        <div class="footer-info-col footer-stagger-item">
          <!-- LIVE: Atelier Details & Hours -->
          <template v-if="!isEdu && data.salonInfo">
            <span class="eyebrow-text text-muted info-heading">
              ATELIER INFORMATION
            </span>

            <div class="salon-details-block font-body caption-text">
              <div class="detail-row">
                <span class="detail-label text-muted">所在地</span>
                <span class="detail-value text-secondary">{{
                  data.salonInfo.location
                }}</span>
              </div>

              <div class="detail-row">
                <span class="detail-label text-muted">駐車場</span>
                <span class="detail-value text-secondary">{{
                  data.salonInfo.access
                }}</span>
              </div>

              <div class="detail-row">
                <span class="detail-label text-muted">営業時間</span>
                <span class="detail-value text-secondary">{{
                  data.salonInfo.hours
                }}</span>
              </div>

              <div class="detail-row">
                <span class="detail-label text-muted">保有資格</span>
                <span class="detail-value text-secondary">{{
                  data.salonInfo.credentials
                }}</span>
              </div>
            </div>
          </template>

          <!-- EDU: Quick Takeaway Bullet Points -->
          <template v-else-if="isEdu && data.curriculumRecap?.length">
            <span class="eyebrow-text text-muted info-heading">
              SYSTEM TAKEAWAYS
            </span>

            <ul class="curriculum-recap-list font-body caption-text">
              <li
                v-for="(point, pIdx) in data.curriculumRecap"
                :key="pIdx"
                class="recap-point"
              >
                <span class="point-bullet" aria-hidden="true"></span>
                <span class="text-secondary">{{ point }}</span>
              </li>
            </ul>
          </template>
        </div>

        <!-- 4. Dynamic Right Column: Back to Top & Sources (Edu) -->
        <div class="footer-extra-col footer-stagger-item">
          <!-- EDU: Citations & Reference Sources -->
          <div
            v-if="isEdu && data.citations?.length"
            class="citations-container"
          >
            <span class="eyebrow-text text-muted info-heading">
              CITATIONS & LINEAGE
            </span>

            <div class="citations-stack caption-text font-body">
              <div
                v-for="(cite, cIdx) in data.citations"
                :key="cIdx"
                class="citation-item"
              >
                <span class="citation-source text-primary">{{
                  cite.source
                }}</span>
                <span class="citation-note text-muted">{{ cite.note }}</span>
              </div>
            </div>
          </div>

          <!-- Back to Top Button -->
          <div class="back-to-top-wrap">
            <button
              type="button"
              class="back-to-top-btn font-body caption-text"
              @click="scrollToTarget(data.actions.backToTop.href)"
            >
              <span>{{ data.actions.backToTop.label }}</span>
              <Icon name="lucide:arrow-up" class="top-icon" />
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Colophon / Copyright Bar -->
      <div class="footer-bottom-bar footer-stagger-item">
        <span class="colophon-studio-text caption-text">
          {{ data.copyright }}
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Section Base */
.editorial-footer-section {
  position: relative;
  background-color: transparent;
  padding-block: var(--space-12) var(--space-8);
  padding-inline: 0.5rem;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .editorial-footer-section {
    padding-inline: 1.5rem;
  }
}

.editorial-shell {
  width: min(1300px, 100%);
  margin-inline: auto;
  box-sizing: border-box;
}

/* Top Subtle Line Divider */
.footer-top-rule {
  width: 100%;
  height: 1px;
  background-color: var(--color-border);
  margin-bottom: var(--space-8);
}

/* =============================================================================
   1. GRID LAYOUT
   ============================================================================= */
.footer-content-grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1.4fr) minmax(0, 0.85fr) minmax(0, 1.35fr)
    minmax(0, 1.1fr);
  gap: clamp(1.5rem, 3.5vw, 3rem);
  align-items: start;
  padding-bottom: var(--space-8);
}

/* 1. Brand Column */
.footer-brand-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.brand-signature-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: var(--space-1);
}

.brand-title {
  margin: 0;
  font-size: var(--text-2xl);
  line-height: var(--line-height-tight);
}

.brand-subtitle {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: 500;
}

.brand-tagline {
  margin: 0;
  line-height: var(--line-height-normal);
}

.footer-primary-action-wrap {
  padding-top: var(--space-4);
}

.btn-arrow {
  width: 13px;
  height: 13px;
}

/* 2. Navigation Column */
.footer-nav-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.nav-heading,
.info-heading {
  letter-spacing: 0.12em;
}

.footer-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.footer-nav-link {
  text-decoration: none;
  font-size: var(--text-sm);
  transition:
    color var(--transition-smooth),
    transform var(--transition-smooth);
  display: inline-flex;
  align-items: center;
}

.footer-nav-link:hover {
  color: var(--accent-pink);
  transform: translateX(3px);
}

/* 3. Info Column: Live Salon Details */
.footer-info-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.salon-details-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.detail-row {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: var(--space-2);
  line-height: var(--line-height-normal);
}

.detail-label {
  font-size: 11px;
}

.detail-value {
  font-size: var(--text-xs);
}

/* 3. Info Column: Educational Curriculum Takeaways */
.curriculum-recap-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.recap-point {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.5;
}

.point-bullet {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--accent-pink);
  flex-shrink: 0;
  margin-top: 6px;
}

/* 4. Extra Column: Citations & Back To Top */
.footer-extra-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-6);
  height: 100%;
}

.citations-container {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.citations-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.citation-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.citation-source {
  font-weight: 600;
  font-size: 11px;
}

.citation-note {
  font-size: 11px;
  line-height: 1.4;
}

.back-to-top-wrap {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  margin-top: auto;
}

.back-to-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.back-to-top-btn:hover {
  border-color: var(--accent-pink);
  color: var(--accent-pink);
  transform: translateY(-2px);
}

.top-icon {
  width: 12px;
  height: 12px;
}

.sidebar-squiggle-wrap {
  width: 150px;
  margin-top: 0.2rem;
}

/* =============================================================================
   2. BOTTOM BAR
   ============================================================================= */
.footer-bottom-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
}

/* =============================================================================
   3. RESPONSIVE BREAKPOINTS
   ============================================================================= */
@media (max-width: 1023px) {
  .footer-content-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-6);
  }

  .footer-brand-col {
    grid-column: span 2;
  }
}

@media (max-width: 639px) {
  .footer-content-grid {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }

  .footer-brand-col {
    grid-column: span 1;
  }

  .full-width-mobile {
    width: 100%;
  }

  .back-to-top-wrap {
    justify-content: center;
  }

  .back-to-top-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
