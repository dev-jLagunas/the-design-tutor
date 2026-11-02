<!-- components/movements/design-02/Design02Navbar.vue -->
<script setup lang="ts">
import { ref } from "vue";
import type { GlobalNavData } from "~/types/schema";

const props = defineProps<{
  data: GlobalNavData;
  isEdu?: boolean;
}>();

const isMobileOpen = ref(false);

const toggleMobile = () => {
  isMobileOpen.value = !isMobileOpen.value;
};

const closeMobile = () => {
  isMobileOpen.value = false;
};

const scrollToSection = (href?: string) => {
  closeMobile();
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
  <header class="navbar-wrapper">
    <div class="container navbar-inner">
      <!-- 1. Brand Logo / Mark -->
      <a
        href="#hero"
        class="brand-link"
        @click.prevent="scrollToSection('#hero')"
      >
        <template v-if="data.logoImage">
          <img
            :src="data.logoImage"
            :alt="data.brandName"
            class="brand-image"
          />
        </template>
        <template v-else>
          <span class="brand-text font-display">{{ data.brandName }}</span>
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
        </template>
      </a>

      <!-- 2. Mid-Nav Context: Border-Only Hours & Maps Link (1024px+) -->
      <div class="nav-middle-info show-1024">
        <div class="info-pill-outline">
          <span class="info-dot"></span>
          <span class="info-hours">{{
            data.statusBadge || "土日祝 & 平日夜 (18:00〜)"
          }}</span>
        </div>
        <span class="info-sep" aria-hidden="true">|</span>
        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noopener noreferrer"
          class="info-map-link"
        >
          <span>白山市徳丸町 (松任駅 車2分)</span>
          <Icon name="lucide:arrow-up-right" class="external-icon" />
        </a>
      </div>

      <!-- 3. Social Media Icon Links (1280px+) -->
      <div class="nav-socials show-1280">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          class="sns-icon-btn"
          aria-label="Instagram"
        >
          <Icon name="lucide:instagram" class="sns-icon" />
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          class="sns-icon-btn"
          aria-label="YouTube"
        >
          <Icon name="lucide:youtube" class="sns-icon" />
        </a>
      </div>

      <!-- 4. Controls: Primary CTA (768px+) & Always-Visible Hamburger -->
      <div class="nav-right-cluster">
        <div v-if="data.primaryAction" class="cta-wrap show-768">
          <a
            :href="data.primaryAction.href"
            class="btn-pink-soft"
            @click.prevent="scrollToSection(data.primaryAction.href)"
          >
            <span>{{ data.primaryAction.label }}</span>
            <Icon name="lucide:arrow-right" class="cta-icon" />
          </a>
        </div>

        <!-- Hamburger Toggle (Soft Shadow Hover) -->
        <button
          type="button"
          class="nav-toggle-btn"
          :aria-expanded="isMobileOpen"
          aria-label="Toggle navigation drawer"
          @click="toggleMobile"
        >
          <span
            class="toggle-bar"
            :class="{ 'is-open-top': isMobileOpen }"
          ></span>
          <span
            class="toggle-bar"
            :class="{ 'is-open-bottom': isMobileOpen }"
          ></span>
        </button>
      </div>
    </div>

    <!-- 5. Slide-In Navigation Drawer (From Right Edge) -->
    <Transition name="drawer-slide-right">
      <div v-if="isMobileOpen" class="sidebar-scrim" @click.self="closeMobile">
        <aside class="sidebar-drawer">
          <!-- Left Column: Navigation Links & Studio Details -->
          <div class="sidebar-primary-col">
            <div class="sidebar-header">
              <span class="sidebar-heading-title font-display">
                {{ isEdu ? "Curriculum Index" : "案内帖" }}
              </span>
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

            <!-- Number-Focused Link Navigation -->
            <ul class="sidebar-nav-list">
              <li v-for="link in data.links" :key="link.href">
                <a
                  :href="link.href"
                  class="sidebar-nav-link"
                  @click.prevent="scrollToSection(link.href)"
                >
                  <span v-if="link.indexNumber" class="nav-idx font-body">
                    {{ link.indexNumber }}
                  </span>
                  <span class="nav-label font-display">{{ link.label }}</span>
                </a>
              </li>
            </ul>

            <!-- Hours, Location & Socials in Sidebar -->
            <div class="sidebar-meta-block">
              <div class="meta-item">
                <span class="meta-label text-xs">営業時間</span>
                <span class="meta-value">{{
                  data.statusBadge || "土日祝 9:00〜18:00 / 平日夜 18:00〜21:00"
                }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label text-xs">所在地 & 駐車場</span>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-link"
                >
                  <span>石川県白山市徳丸町 (敷地内専用駐車場あり)</span>
                  <Icon name="lucide:arrow-up-right" class="external-icon" />
                </a>
              </div>
              <div class="meta-sns-row">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-sns-chip"
                >
                  <Icon name="lucide:instagram" class="chip-icon" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-sns-chip"
                >
                  <Icon name="lucide:youtube" class="chip-icon" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            <div v-if="data.primaryAction" class="sidebar-cta-wrap">
              <a
                :href="data.primaryAction.href"
                class="btn-pink-soft sidebar-full-btn"
                @click.prevent="scrollToSection(data.primaryAction.href)"
              >
                <span>{{ data.primaryAction.label }}</span>
                <Icon name="lucide:arrow-right" class="cta-icon" />
              </a>
            </div>
          </div>

          <!-- Right Column: Abstract Nail Silhouette Illustration -->
          <div class="sidebar-art-col" aria-hidden="true">
            <svg
              viewBox="0 0 320 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="nail-silhouette-svg"
            >
              <path
                d="M160 40C205 40 230 110 230 260C230 330 215 410 160 410C105 410 90 330 90 260C90 110 115 40 160 40Z"
                stroke="#E8DED1"
                stroke-width="1.5"
                stroke-dasharray="4 6"
              />
              <path
                d="M118 310C132 328 188 328 202 310"
                stroke="#DE8698"
                stroke-width="2"
                stroke-linecap="round"
                opacity="0.8"
              />
              <circle cx="160" cy="180" r="44" fill="#F4ECE1" opacity="0.6" />
              <circle cx="185" cy="155" r="22" fill="#E5AC44" opacity="0.3" />
              <path
                d="M140 130C155 105 165 105 180 130"
                stroke="#DE8698"
                stroke-width="1.8"
                stroke-linecap="round"
                opacity="0.65"
              />
            </svg>
            <span class="art-caption text-xs"
              >NUANCE ATELIER &middot; HAKUSAN</span
            >
          </div>
        </aside>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Sticky Seamless Bar */
.navbar-wrapper {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 90;
  background-color: var(--color-bg);
  border: none;
  max-width: 1400px;
  margin-inline: auto;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 76px;
  gap: var(--space-4);
}

/* Brand */
.brand-link {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--color-text);
  line-height: 1.15;
}

.brand-image {
  height: 32px;
  width: auto;
  object-fit: contain;
}

.brand-text {
  font-size: var(--text-xl);
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--color-text);
}

.brand-sub {
  font-family: var(--font-body);
  color: var(--color-muted);
  letter-spacing: 0.1em;
  font-size: 0.65rem;
  margin-top: 2px;
}

/* Mid-Nav Info (1024px+) */
.nav-middle-info {
  display: none;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-family: var(--font-body);
}

/* Border-Only Hours Pill */
.info-pill-outline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: transparent;
  color: var(--color-text);
  font-weight: 500;
}

.info-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--accent-green);
}

.info-sep {
  color: var(--color-border-strong);
}

.info-map-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  text-decoration: none;
  color: var(--color-text-secondary);
  transition: color var(--transition-smooth);
}

.info-map-link:hover {
  color: var(--accent-pink);
}

.external-icon {
  width: 14px;
  height: 14px;
}

/* Social Media (1280px+) */
.nav-socials {
  display: none;
  align-items: center;
  gap: var(--space-2);
}

.sns-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--color-muted);
  text-decoration: none;
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-smooth),
    transform var(--transition-smooth);
}

.sns-icon {
  width: 17px;
  height: 17px;
}

.sns-icon-btn:hover {
  color: var(--accent-pink);
  transform: translateY(-1px);
}

/* Controls Cluster */
.nav-right-cluster {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.cta-wrap {
  display: none;
}

/* Micro-interaction: icon slide inside shared button */
.cta-icon {
  width: 14px;
  height: 14px;
  transition: transform var(--transition-smooth);
}

.btn-pink-soft:hover .cta-icon {
  transform: translateX(3px);
}

/* Restrained Hamburger (Shadow on Hover, No Harsh Color Changes) */
.nav-toggle-btn {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  padding: 8px;
  transition:
    box-shadow var(--transition-smooth),
    transform var(--transition-smooth);
}

.nav-toggle-btn:hover {
  box-shadow: 0 4px 14px rgba(45, 39, 36, 0.08);
  transform: translateY(-1px);
}

.toggle-bar {
  width: 20px;
  height: 1.5px;
  background-color: var(--color-text);
  transition:
    transform var(--transition-smooth),
    opacity var(--transition-smooth);
}

.toggle-bar.is-open-top {
  transform: translateY(3.25px) rotate(45deg);
}

.toggle-bar.is-open-bottom {
  transform: translateY(-3.25px) rotate(-45deg);
}

/* Responsive Visibility Hooks */
@media (min-width: 768px) {
  .show-768 {
    display: flex !important;
  }
}

@media (min-width: 1024px) {
  .show-1024 {
    display: inline-flex !important;
  }
}

@media (min-width: 1280px) {
  .show-1280 {
    display: inline-flex !important;
  }
}

/* Sidebar Drawer Overlay (Below 76px Header, Aligned Right) */
.sidebar-scrim {
  position: fixed;
  top: 76px;
  right: 0;
  width: 100vw;
  height: calc(100vh - 76px);
  height: calc(100dvh - 76px);
  background: rgba(45, 39, 36, 0.28);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 85;
  display: flex;
  justify-content: flex-end;
}

.sidebar-drawer {
  width: 100%;
  max-width: 680px;
  height: 100%;
  background-color: var(--color-bg);
  box-shadow: -12px 0 36px rgba(45, 39, 36, 0.08);
  display: grid;
  grid-template-columns: 1fr;
  padding: var(--space-8);
  overflow-y: auto;
  box-sizing: border-box;
}

@media (min-width: 680px) {
  .sidebar-drawer {
    grid-template-columns: 1.25fr 0.75fr;
    gap: var(--space-8);
  }
}

.sidebar-primary-col {
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  margin-bottom: var(--space-6);
}

.sidebar-heading-title {
  font-size: var(--text-2xl);
  font-weight: 500;
  color: var(--color-text);
  display: block;
}

.sidebar-squiggle-wrap {
  width: 130px;
  margin-top: var(--space-2);
}

/* Nav Links */
.sidebar-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-8);
}

.sidebar-nav-link {
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-3);
  text-decoration: none;
  padding: var(--space-1) 0;
  transition: transform var(--transition-smooth);
}

.nav-idx {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-pink);
  transition: color var(--transition-smooth);
}

.nav-label {
  font-size: var(--text-xl);
  color: var(--color-text);
  font-weight: 500;
  transition: color var(--transition-smooth);
}

.sidebar-nav-link:hover {
  transform: translateX(4px);
}

.sidebar-nav-link:hover .nav-idx {
  color: var(--accent-orange);
}

.sidebar-nav-link:hover .nav-label {
  color: var(--accent-pink);
}

/* Meta Block in Sidebar */
.sidebar-meta-block {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-label {
  color: var(--color-muted);
  font-weight: 600;
  letter-spacing: 0.04em;
}

.meta-value {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.meta-link {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  transition: color var(--transition-smooth);
}

.meta-link:hover {
  color: var(--accent-pink);
}

.meta-sns-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.meta-sns-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background-color: var(--color-surface);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-weight: 500;
  transition:
    background-color var(--transition-smooth),
    color var(--transition-smooth);
}

.chip-icon {
  width: 14px;
  height: 14px;
}

.meta-sns-chip:hover {
  background-color: var(--accent-pink);
  color: #ffffff;
}

.sidebar-cta-wrap {
  margin-top: var(--space-6);
}

.sidebar-full-btn {
  width: 100%;
}

/* Art Column (Empty Space Filling) */
.sidebar-art-col {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-left: 1px solid var(--color-border);
  padding-left: var(--space-6);
}

@media (min-width: 680px) {
  .sidebar-art-col {
    display: flex;
  }
}

.nail-silhouette-svg {
  width: 100%;
  max-width: 220px;
  height: auto;
}

.art-caption {
  margin-top: var(--space-4);
  color: var(--color-muted);
  letter-spacing: 0.12em;
  font-weight: 600;
}

/* Slide-in Transition from Right */
.drawer-slide-right-enter-active,
.drawer-slide-right-leave-active {
  transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-slide-right-enter-active .sidebar-drawer,
.drawer-slide-right-leave-active .sidebar-drawer {
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-slide-right-enter-from,
.drawer-slide-right-leave-to {
  opacity: 0;
}

.drawer-slide-right-enter-from .sidebar-drawer,
.drawer-slide-right-leave-to .sidebar-drawer {
  transform: translateX(100%);
}
</style>
