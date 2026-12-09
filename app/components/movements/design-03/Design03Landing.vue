<!-- components/movements/design-03/Design03Landing.vue -->
<script setup lang="ts">
import "~/assets/css/design-03/theme.css";
import { computed, ref } from "vue";
import { useShowcaseStore } from "~/stores/useShowcaseStore";
import TheNavbar from "./TheNavbar.vue";
import TheHero from "./TheHero.vue";

const store = useShowcaseStore();
const sections = computed(() => store.activeSections as any);

export type CanvasBg =
  | "bg-sanctuary"
  | "bg-blue"
  | "bg-yellow"
  | "bg-pink"
  | "bg-lime";

// Global background state controlled via TheNavbar's BG chooser
const globalCanvas = ref<CanvasBg>("bg-sanctuary");
</script>

<template>
  <div v-if="sections" :class="['sunpunch-landing-root', globalCanvas]">
    <!-- Fixed Ben-Day halftone dot texture layer across the global canvas -->
    <div class="halftone-overlay" aria-hidden="true"></div>

    <!-- Top-level tactile navigation bar -->
    <TheNavbar v-model:canvas="globalCanvas" />
    <TheHero />

    <!-- Main sectional canvas container -->
    <main class="landing-main-stage">
      <!-- Sections 00–05 will mount sequentially here -->
    </main>
  </div>
</template>

<style scoped>
.sunpunch-landing-root {
  position: relative;
  min-height: 100vh;
  width: 100%;
  transition: background-color var(--transition-smooth);
}

.halftone-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  /* Layer 1: Sparse, razor-thin black elongated diamond stars (4 per 640x640 tile)
     Layer 2: Original subtle 16px background dot grid */
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640' viewBox='0 0 640 640'%3E%3Cpath d='M118 72 L119.1 94 L131 95 L119.1 96 L118 118 L116.9 96 L105 95 L116.9 94 Z' fill='%230E0E11' fill-opacity='0.12'/%3E%3Cpath d='M492 184 L493 202 L503 203 L493 204 L492 222 L491 204 L481 203 L491 202 Z' fill='%230E0E11' fill-opacity='0.1'/%3E%3Cpath d='M246 410 L247.1 432 L259 433 L247.1 434 L246 456 L244.9 434 L233 433 L244.9 432 Z' fill='%230E0E11' fill-opacity='0.11'/%3E%3Cpath d='M558 518 L559 535 L568 536 L559 537 L558 554 L557 537 L548 536 L557 535 Z' fill='%230E0E11' fill-opacity='0.1'/%3E%3C/svg%3E"),
    radial-gradient(rgba(14, 14, 17, 0.1) 1.25px, transparent 1.25px);
  background-size:
    640px 640px,
    16px 16px;
  background-position:
    0 0,
    0 0;
}

.landing-main-stage {
  position: relative;
  z-index: 1;
  width: 100%;
}
</style>
