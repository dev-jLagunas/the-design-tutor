<!-- components/movements/design-02/Design02Landing.vue -->
<script setup lang="ts">
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import { useShowcaseStore } from "~/stores/useShowcaseStore";

import Design02Navbar from "./Design02Navbar.vue";
import Design02Hero from "./Design02Hero.vue";
import Design02SectionOne from "./Design02Section01.vue";
import Design02SectionTwo from "./Design02Section02.vue";
import Design02SectionThree from "./Design02Section03.vue";

const route = useRoute();
const store = useShowcaseStore();

watch(
  () => route.query.view,
  (view) => {
    store.setMode(view === "live" ? "live" : "edu");
  },
  { immediate: true },
);

// Type assertion prevents the ComponentPublicInstance ts-plugin error
const sections = computed(() => store.activeSections as any);
const isEdu = computed(() => store.isEduMode);
</script>

<template>
  <div v-if="sections" class="moes-landing-root">
    <!-- Standalone Navbar -->
    <Design02Navbar :data="sections.navbar" :is-edu="isEdu" />
    <!-- Section Zero: Hero -->
    <Design02Hero :data="sections.hero" :is-edu="isEdu" />
    <!-- Section One: Services -->
    <Design02SectionOne :data="sections.section01" :is-edu="isEdu" />
    <!-- Section Two: First Time Visitors -->
    <Design02SectionTwo :data="sections.section02" :is-edu="isEdu" />
    <!-- Section Three: About Moe -->
    <Design02SectionThree :data="sections.section03" :is-edu="isEdu" />
  </div>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

.moes-landing-root {
  min-height: 100vh;
  width: 100%;
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  position: relative;
  box-sizing: border-box;
  padding-inline: 0.5rem;
}

/* Adds 4rem spacing between every section following the hero/navbar */
.moes-landing-root :deep(section + section),
.moes-landing-root :deep(.pin-spacer + section),
.moes-landing-root :deep(section + .pin-spacer) {
  margin-top: 1rem; /* or var(--space-16) from theme.css */
}

.moes-landing-root :deep(*),
.moes-landing-root :deep(*::before),
.moes-landing-root :deep(*::after) {
  box-sizing: border-box;
}
</style>
