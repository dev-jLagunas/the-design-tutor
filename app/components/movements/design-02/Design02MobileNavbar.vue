<!-- components/movements/design-02/Design02MobileNavbar.vue -->
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import type { GlobalNavData } from "~/types/schema";

const props = defineProps<{
  data: GlobalNavData;
  isEdu?: boolean;
}>();

const activeSectionId = ref<string>("");
let observer: IntersectionObserver | null = null;

// Map section links to contextual Lucide icons and concise mobile labels
const getNavMeta = (href: string, label: string) => {
  switch (href) {
    case "#services":
      return {
        icon: "lucide:sparkles",
        shortLabel: props.isEdu ? "Menu" : "メニュー",
      };
    case "#guide":
      return {
        icon: "lucide:compass",
        shortLabel: props.isEdu ? "Guide" : "ご案内",
      };
    case "#about":
      return {
        icon: "lucide:user",
        shortLabel: props.isEdu ? "Atelier" : "想い",
      };
    case "#gallery":
      return {
        icon: "lucide:grid",
        shortLabel: props.isEdu ? "Gallery" : "意匠録",
      };
    case "#booking":
      return {
        icon: "lucide:calendar-heart",
        shortLabel: props.isEdu ? "Booking" : "ご予約",
      };
    default:
      return {
        icon: "lucide:circle",
        shortLabel: label,
      };
  }
};

const scrollToSection = (href: string) => {
  if (typeof window === "undefined" || !href) return;
  activeSectionId.value = href;
  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
      return;
    }
  }
  window.location.hash = href;
};

onMounted(() => {
  if (typeof window === "undefined") return;

  const sectionIds =
    props.data?.links?.map((l) => l.href.replace("#", "")) || [];

  // Observes sections when they pass near the vertical middle of the viewport
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSectionId.value = `#${entry.target.id}`;
        }
      });
    },
    {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    },
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer?.observe(el);
  });
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <nav
    v-if="data?.links?.length"
    class="mobile-bottom-bar"
    aria-label="Mobile Navigation"
  >
    <div class="bar-inner">
      <button
        v-for="link in data.links"
        :key="link.href"
        type="button"
        class="nav-tab"
        :class="{
          'is-active': activeSectionId === link.href,
          'is-cta': link.href === '#booking',
        }"
        @click="scrollToSection(link.href)"
      >
        <span class="tab-icon-wrap">
          <Icon
            :name="getNavMeta(link.href, link.label).icon"
            class="tab-icon"
          />
        </span>
        <span class="tab-label font-body">
          {{ getNavMeta(link.href, link.label).shortLabel }}
        </span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Strict hide on tablet & desktop (768px+) */
@media (min-width: 768px) {
  .mobile-bottom-bar {
    display: none !important;
  }
}

/* Strict mobile display (<= 767px) */
@media (max-width: 767px) {
  .mobile-bottom-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 95;
    background-color: var(--color-bg);
    border-top: 1px solid var(--color-border);
    box-shadow: 0 -4px 18px rgba(45, 39, 36, 0.04);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    box-sizing: border-box;
  }

  .bar-inner {
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 58px;
    padding-inline: var(--space-2);
    max-width: 480px;
    margin-inline: auto;
  }

  .nav-tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    flex: 1;
    height: 100%;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    color: var(--color-text-secondary);
    transition: all var(--transition-smooth);
    -webkit-tap-highlight-color: transparent;
  }

  .nav-tab:active {
    transform: scale(0.92);
  }

  .tab-icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: var(--radius-pill);
    transition: all var(--transition-smooth);
  }

  .tab-icon {
    width: 18px;
    height: 18px;
    stroke-width: 1.8;
  }

  .tab-label {
    font-size: 10px;
    line-height: 1;
    letter-spacing: 0.02em;
    font-weight: 500;
    transition: all var(--transition-smooth);
  }

  /* Active Section State: elevated, bold, popped */
  .nav-tab.is-active {
    color: var(--color-text);
  }

  .nav-tab.is-active .tab-icon-wrap {
    background-color: var(--color-surface);
    transform: translateY(-2px) scale(1.1);
    box-shadow: 0 3px 10px rgba(45, 39, 36, 0.08);
  }

  .nav-tab.is-active .tab-label {
    font-weight: 700;
  }

  /* Booking CTA tab accentuation */
  .nav-tab.is-cta {
    color: var(--accent-pink);
  }

  .nav-tab.is-cta .tab-icon-wrap {
    background-color: rgba(222, 134, 152, 0.12);
  }

  .nav-tab.is-cta.is-active .tab-icon-wrap {
    background-color: var(--accent-pink);
    color: #ffffff;
    box-shadow: 0 4px 14px rgba(222, 134, 152, 0.35);
  }

  .nav-tab.is-cta.is-active {
    color: var(--accent-pink);
  }
}
</style>
