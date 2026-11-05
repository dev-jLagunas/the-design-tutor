<!-- components/movements/design-03/Design03Landing.vue -->
<script setup lang="ts">
import { computed } from "vue";
import { useShowcaseStore } from "~/stores/useShowcaseStore";

const store = useShowcaseStore();

// Hydrated dual-mode section container (Live Commercial vs. Educational)
const sections = computed(() => store.activeSections as any);
const isEdu = computed(() => store.isEduMode);
</script>

<template>
  <div v-if="sections" class="sunpunch-landing-root">
    <div class="scaffold-placeholder flex-col flex-center">
      <div class="mode-badge font-b-group">
        {{
          isEdu
            ? "EDUCATIONAL MODE // DESIGN 03"
            : "LIVE COMMERCIAL MODE // DROP 01"
        }}
      </div>

      <h1 class="hero-display-title">
        {{ sections.hero?.title || "SUNPUNCH EYEWEAR" }}
      </h1>

      <p v-if="sections.hero?.subtitle" class="hero-subtitle">
        {{ sections.hero.subtitle }}
      </p>

      <p class="scaffold-status-msg">
        New design has been created and is routeable to.
      </p>

      <div class="spec-status-cluster flex-center">
        <span class="status-chip">SLUG: sunpunch-eyewear</span>
        <span class="status-chip">CATEGORY: Maximalism</span>
        <span class="status-chip">PRICE: $60 – $85</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Base theme variables and landing container scaffolding */
.sunpunch-landing-root {
  min-height: 100vh;
  width: 100%;
  background-color: var(--color-bg, #faf7f0);
  color: var(--color-text, #0e0e11);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  box-sizing: border-box;
}

.scaffold-placeholder {
  width: 100%;
  max-width: 680px;
  background: #ffffff;
  border: 2.5px solid #0e0e11;
  box-shadow: 6px 6px 0px #0e0e11;
  border-radius: 14px;
  padding: 3rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

.mode-badge {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background: #d8ff38;
  color: #0e0e11;
  border: 1.5px solid #0e0e11;
}

.hero-display-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  color: #0e0e11;
  margin: 0;
}

.hero-subtitle {
  font-size: 1rem;
  color: #5a5a66;
  margin: 0;
  line-height: 1.5;
}

.scaffold-status-msg {
  font-size: 0.95rem;
  font-weight: 600;
  color: #ff4d00;
  margin: 0;
}

.spec-status-cluster {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 0.5rem;
}

.status-chip {
  font-size: 0.72rem;
  font-family: ui-monospace, Menlo, Monaco, Consolas, monospace;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 4px;
  background: #f4f4f6;
  border: 1px solid #d4d4d8;
  color: #0e0e11;
}
</style>
