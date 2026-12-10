<!-- components/movements/design-03/TheNavbar.vue -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import gsap from "gsap";
import { useShowcaseStore } from "~/stores/useShowcaseStore";
import type { CanvasBg } from "./Design03Landing.vue";

const props = defineProps<{
  canvas: CanvasBg;
}>();

const emit = defineEmits<{
  (e: "update:canvas", value: CanvasBg): void;
}>();

const store = useShowcaseStore();

const navbarData = computed(() => {
  const active = (store.activeSections as any)?.navbar;
  return {
    brandName: active?.brandName || "SUNPUNCH",
    subBrandName: active?.subBrandName || "Venice, CA // Worldwide",
    statusBadge: active?.statusBadge || "LIMITED DROP 01 LIVE",
    menuLabel: active?.menuLabel || "MENU",
    links: active?.links || [],
    primaryAction: active?.primaryAction || {
      label: "GRAB A PAIR",
      href: "#collection",
    },
  };
});

// Placeholder sunglasses image for the open space left of the drawer
const drawerShowcaseImage =
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80";

const canvasOptions: { id: CanvasBg; label: string; swatchClass: string }[] = [
  { id: "bg-sanctuary", label: "Off-White", swatchClass: "bg-sanctuary" },
  { id: "bg-blue", label: "Cobalt Blue", swatchClass: "bg-blue" },
  { id: "bg-yellow", label: "Safety Yellow", swatchClass: "bg-yellow" },
  { id: "bg-pink", label: "Hot Pink", swatchClass: "bg-pink" },
  { id: "bg-lime", label: "Acid Lime", swatchClass: "bg-lime" },
];

const navShellRef = ref<HTMLElement | null>(null);
const isDrawerOpen = ref(false);
const activeHref = ref<string>("#hero");
let gsapCtx: gsap.Context | null = null;

const toggleDrawer = () => {
  isDrawerOpen.value = !isDrawerOpen.value;
};

const closeDrawer = () => {
  isDrawerOpen.value = false;
};

const selectCanvas = (value: CanvasBg) => {
  emit("update:canvas", value);
};

const navigateToSection = (href: string) => {
  activeHref.value = href;
  closeDrawer();

  if (!href || !href.startsWith("#")) return;
  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

watch(isDrawerOpen, (open) => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = open ? "hidden" : "";
  }
});

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && isDrawerOpen.value) {
    closeDrawer();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);

  // Tactile GSAP slide-and-bounce entrance from the left on mount/revisit
  if (navShellRef.value) {
    gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { clearProps: "transform" } });

      tl.from(navShellRef.value, {
        x: -72,
        opacity: 0,
        duration: 0.68,
        ease: "back.out(1.55)",
      }).from(
        ".gsap-nav-item",
        {
          x: -18,
          opacity: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: "back.out(1.4)",
        },
        "-=0.38",
      );
    }, navShellRef.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
  if (gsapCtx) {
    gsapCtx.revert();
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>

<template>
  <header class="navbar-wrapper">
    <div class="container">
      <!-- Main Ink-Bordered Tactile Navbar -->
      <div ref="navShellRef" class="card nav-shell">
        <!-- =================================================================
             ROW 1: TOP STRIP (Desktop includes Brand on top; Tablet hides it)
             ================================================================= -->
        <div class="nav-top-strip hide-mobile">
          <div class="top-strip-left">
            <!-- Brand Lockup shown on TOP for full-width desktop (> 1120px) -->
            <a
              href="#hero"
              class="brand-link show-desktop-only gsap-nav-item"
              @click.prevent="navigateToSection('#hero')"
            >
              <span class="font-display brand-name">{{
                navbarData.brandName
              }}</span>
            </a>

            <span class="status-pill-plain bg-lime gsap-nav-item">
              {{ navbarData.statusBadge }}
            </span>

            <span class="sub-brand-text gsap-nav-item">{{
              navbarData.subBrandName
            }}</span>
          </div>

          <!-- Compact Stacked BG Color Picker -->
          <div
            class="bg-picker-compact gsap-nav-item"
            role="group"
            aria-label="Global background color"
          >
            <span class="picker-micro-label">BG</span>
            <div class="swatch-cluster">
              <button
                v-for="opt in canvasOptions"
                :key="opt.id"
                type="button"
                :class="[
                  'swatch-btn',
                  opt.swatchClass,
                  { 'is-active': props.canvas === opt.id },
                ]"
                :title="opt.label"
                :aria-label="`Set background to ${opt.label}`"
                :aria-pressed="props.canvas === opt.id"
                @click="selectCanvas(opt.id)"
              ></button>
            </div>
          </div>
        </div>

        <!-- =================================================================
             ROW 2: MAIN ROW
             ================================================================= -->
        <div class="nav-main-row">
          <!-- Brand Lockup shown on BOTTOM for iPad & Mobile (<= 1120px) -->
          <a
            href="#hero"
            class="brand-link show-tablet-down gsap-nav-item"
            @click.prevent="navigateToSection('#hero')"
          >
            <span class="font-display brand-name">{{
              navbarData.brandName
            }}</span>
          </a>

          <!-- Full-Width Desktop Section Links -->
          <nav class="desktop-links" aria-label="Section navigation">
            <a
              v-for="link in navbarData.links"
              :key="link.href"
              :href="link.href"
              :class="[
                'nav-pill-link',
                'gsap-nav-item',
                { 'is-active': activeHref === link.href },
              ]"
              @click.prevent="navigateToSection(link.href)"
            >
              <span v-if="link.indexNumber" class="link-index">
                {{ link.indexNumber }}
              </span>
              <span>{{ link.label }}</span>
            </a>
          </nav>

          <!-- Right Actions -->
          <div class="nav-right">
            <!-- Primary CTA: Icon + Text on > 475px, Icon-only on <= 475px -->
            <a
              :href="navbarData.primaryAction.href"
              class="btn-primary nav-cta gsap-nav-item"
              :aria-label="navbarData.primaryAction.label"
              :title="navbarData.primaryAction.label"
              @click.prevent="navigateToSection(navbarData.primaryAction.href)"
            >
              <svg
                class="sunglasses-icon"
                viewBox="0 0 28 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 3.5H11.5L10.3 10.5C10.1 11.6 9.1 12.5 8 12.5H4.2C3 12.5 2 11.6 1.8 10.4L1 3.5Z"
                  fill="#0E0E11"
                  stroke="#FFFFFF"
                  stroke-width="1.5"
                />
                <path
                  d="M16.5 3.5H27L26.2 10.4C26 11.6 25 12.5 23.8 12.5H20C18.9 12.5 17.9 11.6 17.7 10.5L16.5 3.5Z"
                  fill="#0E0E11"
                  stroke="#FFFFFF"
                  stroke-width="1.5"
                />
                <path
                  d="M11.2 4.5C12.8 3.6 15.2 3.6 16.8 4.5"
                  stroke="#FFFFFF"
                  stroke-width="1.75"
                  stroke-linecap="round"
                />
              </svg>
              <span class="cta-label">{{
                navbarData.primaryAction.label
              }}</span>
            </a>

            <!-- Mobile & iPad Drawer Toggle Button: Icon + Text > 475px, Icon-only <= 475px -->
            <button
              type="button"
              class="drawer-toggle-btn show-tablet-down gsap-nav-item"
              :aria-expanded="isDrawerOpen"
              :aria-label="navbarData.menuLabel"
              :title="navbarData.menuLabel"
              aria-controls="sunpunch-nav-drawer"
              @click="toggleDrawer"
            >
              <span class="hamburger-bars" aria-hidden="true">
                <span></span>
                <span></span>
              </span>
              <span class="menu-label">{{ navbarData.menuLabel }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- =====================================================================
         RESPONSIVE DRAWER OVERLAY (Image Showcase Left + Sidebar Right)
         ===================================================================== -->
    <Teleport to="body">
      <Transition name="drawer-fade">
        <div
          v-if="isDrawerOpen"
          class="drawer-backdrop sunpunch-landing-root"
          @click.self="closeDrawer"
        >
          <!-- Left-Side Visual Showcase Stage over Overlay -->
          <div class="overlay-media-stage" @click.self="closeDrawer">
            <figure class="overlay-photo-card">
              <img
                :src="drawerShowcaseImage"
                alt="SUNPUNCH statement sunglasses editorial preview"
                class="overlay-photo"
              />
              <figcaption class="overlay-photo-caption">
                <span class="status-pill-plain bg-yellow">DROP 01</span>
                <span class="caption-text">{{ navbarData.subBrandName }}</span>
              </figcaption>
            </figure>
          </div>

          <!-- Right-Side Navigation Drawer -->
          <aside
            id="sunpunch-nav-drawer"
            class="drawer-panel"
            role="dialog"
            aria-modal="true"
            :aria-label="`${navbarData.brandName} navigation menu`"
          >
            <div class="drawer-header">
              <div class="drawer-title-stack">
                <span class="font-display text-xl">{{
                  navbarData.brandName
                }}</span>
                <span class="status-pill-plain bg-lime">
                  {{ navbarData.statusBadge }}
                </span>
              </div>

              <button
                type="button"
                class="drawer-close-btn"
                aria-label="Close navigation menu"
                @click="closeDrawer"
              >
                ✕
              </button>
            </div>

            <!-- Section Jump Links -->
            <nav class="drawer-nav-list" aria-label="Mobile section navigation">
              <a
                v-for="link in navbarData.links"
                :key="link.href"
                :href="link.href"
                :class="[
                  'drawer-link-pill',
                  { 'is-active': activeHref === link.href },
                ]"
                @click.prevent="navigateToSection(link.href)"
              >
                <span class="drawer-link-left">
                  <span v-if="link.indexNumber" class="drawer-index-tag">
                    {{ link.indexNumber }}
                  </span>
                  <span>{{ link.label }}</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </nav>

            <!-- Circles-Only BG Color Picker -->
            <div class="drawer-bg-section">
              <span class="eyebrow">BG COLOR</span>
              <div class="drawer-swatch-row">
                <button
                  v-for="opt in canvasOptions"
                  :key="opt.id"
                  type="button"
                  :class="[
                    'drawer-swatch-circle',
                    opt.swatchClass,
                    { 'is-active': props.canvas === opt.id },
                  ]"
                  :title="opt.label"
                  :aria-label="`Set background to ${opt.label}`"
                  :aria-pressed="props.canvas === opt.id"
                  @click="selectCanvas(opt.id)"
                ></button>
              </div>
            </div>

            <!-- Bottom Primary CTA -->
            <div class="drawer-footer">
              <a
                :href="navbarData.primaryAction.href"
                class="btn-primary drawer-cta"
                @click.prevent="
                  navigateToSection(navbarData.primaryAction.href)
                "
              >
                {{ navbarData.primaryAction.label }}
              </a>
            </div>
          </aside>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
/* =========================================================================
   STICKY WRAPPER & STACKED TACTILE SHELL
   ========================================================================= */
.navbar-wrapper {
  position: sticky;
  top: 0;
  z-index: 40;
  padding-top: var(--space-4);
  padding-bottom: var(--space-2);
}

.nav-shell {
  padding: var(--space-3) var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  background-color: var(--color-surface);
}

/* =========================================================================
   ROW 1: TOP UTILITY STRIP (Subtle Low-Opacity Divider)
   ========================================================================= */
.nav-top-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid rgba(14, 14, 17, 0.16);
}

.top-strip-left {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.status-pill-plain {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-2);
  border-radius: var(--radius-xs);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text);
  user-select: none;
  white-space: nowrap;
}

.sub-brand-text {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

.bg-picker-compact {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.picker-micro-label {
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1;
  color: var(--color-text-secondary);
  user-select: none;
}

.swatch-cluster {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.swatch-btn {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 1.5px solid var(--color-border);
  cursor: pointer;
  padding: 0;
  transition: transform var(--transition-fast);
}

.swatch-btn:hover {
  transform: scale(1.2);
}

.swatch-btn.is-active {
  outline: 2px solid var(--color-border);
  outline-offset: 1.5px;
  transform: scale(1.12);
}

/* =========================================================================
   ROW 2: MAIN NAVIGATION BAR
   ========================================================================= */
.nav-main-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-width: 0;
}

/* Subtle Brand Hover: Wider letter tracking + lime accent text */
.brand-link {
  display: inline-flex;
  align-items: center;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-pill);
  text-decoration: none !important;
  color: var(--color-text);
  flex-shrink: 0;
  min-width: 0;
}

.brand-name {
  font-size: var(--text-2xl);
  font-weight: 800;
  letter-spacing: -0.03em;
  white-space: nowrap;
  text-decoration: none !important;
  transition:
    letter-spacing 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 180ms ease;
}

.brand-link:hover .brand-name,
.brand-link:focus-visible .brand-name {
  letter-spacing: 0.04em;
  color: var(--accent-lime);
  text-shadow:
    -1px -1px 0 var(--color-border),
    1px -1px 0 var(--color-border),
    -1px 1px 0 var(--color-border),
    1px 1px 0 var(--color-border);
}

/* Full-Width Desktop Links */
.desktop-links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  flex: 1;
}

.nav-pill-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-pill);
  border: 2px solid transparent;
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.04em;
  text-decoration: none;
  color: var(--color-text);
  white-space: nowrap;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast);
}

.nav-pill-link:hover {
  background-color: var(--accent-yellow);
}

.nav-pill-link.is-active {
  background-color: transparent;
  border-color: var(--color-border);
}

.nav-pill-link.is-active:hover {
  background-color: var(--accent-yellow);
}

.link-index {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.7rem;
  opacity: 0.7;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
}

.nav-cta {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-xs);
  white-space: nowrap;
}

.sunglasses-icon {
  width: 22px;
  height: 11px;
  flex-shrink: 0;
  display: block;
}

/* Tablet / Mobile Drawer Toggle Pill */
.drawer-toggle-btn {
  display: none;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-pill);
  border: var(--border-heavy);
  background-color: var(--accent-lime);
  color: var(--color-text);
  box-shadow: var(--shadow-hard-sm);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.05em;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    background-color var(--transition-fast);
}

.drawer-toggle-btn:hover {
  background-color: var(--color-surface);
  transform: translate(-1px, -1px);
  box-shadow: var(--shadow-hard);
}

.hamburger-bars {
  display: inline-flex;
  flex-direction: column;
  gap: 3px;
  width: 14px;
  flex-shrink: 0;
}

.hamburger-bars span {
  display: block;
  width: 100%;
  height: 2.5px;
  background-color: var(--color-border);
  border-radius: 2px;
}

/* =========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================= */
.show-tablet-down {
  display: none;
}

@media (max-width: 1120px) {
  .show-desktop-only {
    display: none;
  }
  .desktop-links {
    display: none;
  }
  .show-tablet-down {
    display: inline-flex;
  }
}

@media (max-width: 680px) {
  .hide-mobile {
    display: none;
  }
  .nav-shell {
    padding: var(--space-2) var(--space-3);
    gap: 0;
  }
  .brand-name {
    font-size: var(--text-lg);
  }
}

/* <= 475px: Both primary CTA and Menu toggle become compact icon-only pills */
@media (max-width: 500px) {
  .nav-shell {
    padding: var(--space-2) var(--space-2);
  }
  .nav-main-row {
    gap: var(--space-2);
  }
  .brand-link {
    padding-inline: var(--space-1);
  }
  .brand-name {
    font-size: 0.95rem;
  }
  .nav-right {
    gap: 6px;
  }
  .nav-cta,
  .drawer-toggle-btn {
    padding: 7px 10px;
    gap: 0;
  }
  .cta-label,
  .menu-label {
    display: none;
  }
}

/* =========================================================================
   TELEPORTED OVERLAY: LEFT SHOWCASE IMAGE + RIGHT DRAWER PANEL
   ========================================================================= */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  min-height: unset;
  background-color: rgba(14, 14, 17, 0.6);
  backdrop-filter: blur(4px);
  z-index: 999;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: var(--space-5);
  padding: var(--space-4);
}

.overlay-media-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  min-width: 0;
}

.overlay-photo-card {
  margin: 0;
  width: 100%;
  max-width: 440px;
  background-color: var(--color-surface);
  border: var(--border-heavy);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hard-lg);
  padding: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  transform: rotate(-1.5deg);
}

.overlay-photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--radius-md);
  border: var(--border-thin);
  display: block;
}

.overlay-photo-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-inline: var(--space-1);
}

.caption-text {
  font-size: var(--text-xs);
  font-weight: 800;
  color: var(--color-text);
}

@media (max-width: 680px) {
  .drawer-backdrop {
    justify-content: flex-end;
    padding: var(--space-3);
  }
  .overlay-media-stage {
    display: none;
  }
}

.drawer-panel {
  width: 100%;
  max-width: 360px;
  height: 100%;
  flex-shrink: 0;
  background-color: var(--color-surface);
  border: var(--border-heavy);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hard-lg);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  overflow-y: auto;
  color: var(--color-text);
  font-family: var(--font-body);
}

.drawer-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: var(--border-heavy);
}

.drawer-title-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}

.drawer-close-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: var(--border-heavy);
  background-color: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-hard-sm);
  font-weight: 800;
  font-size: var(--text-base);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
}

.drawer-close-btn:hover {
  background-color: var(--accent-pink);
  color: #ffffff;
  transform: translate(-1px, -1px);
}

.drawer-nav-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.drawer-link-pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-pill);
  border: var(--border-heavy);
  background-color: var(--color-bg);
  color: var(--color-text);
  box-shadow: var(--shadow-hard-sm);
  text-decoration: none;
  font-weight: 800;
  font-size: var(--text-sm);
  letter-spacing: 0.03em;
  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast),
    box-shadow var(--transition-fast);
}

.drawer-link-pill:hover,
.drawer-link-pill.is-active {
  background-color: var(--accent-lime);
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-hard);
}

.drawer-link-left {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.drawer-index-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 6px;
  border-radius: var(--radius-xs);
  border: var(--border-thin);
  background-color: var(--color-surface);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: var(--text-xs);
}

.drawer-bg-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background-color: var(--color-bg);
  border: var(--border-thin);
  border-radius: var(--radius-md);
}

.drawer-swatch-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.drawer-swatch-circle {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid var(--color-border);
  cursor: pointer;
  padding: 0;
  transition: transform var(--transition-fast);
}

.drawer-swatch-circle:hover {
  transform: scale(1.15);
}

.drawer-swatch-circle.is-active {
  outline: 2px solid var(--color-border);
  outline-offset: 2px;
  transform: scale(1.12);
}

.drawer-footer {
  margin-top: auto;
  padding-top: var(--space-2);
}

.drawer-cta {
  width: 100%;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 180ms ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
</style>
