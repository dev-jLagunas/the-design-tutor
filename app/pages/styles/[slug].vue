<!-- pages/styles/[slug].vue -->
<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useShowcaseStore } from "~/stores/useShowcaseStore";

definePageMeta({
  layout: "blank",
});

const route = useRoute();
const store = useShowcaseStore();
const slug = computed(() => route.params.slug as string);

// Call immediately in setup BEFORE any template or child renders:
store.loadMovement(
  route.params.slug as string,
  route.query.view as "live" | "edu",
);
</script>

<template>
  <!-- Guard with store.currentMovement?.id (or slug) so children NEVER mount with stale data -->
  <main
    v-if="
      store.currentMovement &&
      (store.currentMovement.id === slug || store.currentMovement.slug === slug)
    "
    :key="route.fullPath"
    class="showcase-canvas-root"
  >
    <MovementsDesign01EditorialPizzaLanding v-if="slug === 'editorial-pizza'" />

    <MovementsDesign02Design02Landing v-else-if="slug === 'moes-nails'" />
    <MovementsDesign03Design03Landing v-else-if="slug === 'sunpunch-eyewear'" />
  </main>
</template>
