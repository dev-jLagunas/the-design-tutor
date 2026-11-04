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

// Hydrates store during SSR / page navigation without waiting for onMounted
await useAsyncData(`movement-${route.params.slug}`, () => {
  store.loadMovement(
    route.params.slug as string,
    route.query.view as "live" | "edu",
  );
  return Promise.resolve(true);
});
</script>

<template>
  <main v-if="store.currentMovement" class="showcase-canvas-root">
    <!-- Lazy prefix code-splits Movement 01 into an independent async chunk -->
    <LazyMovementsDesign01EditorialPizzaLanding
      v-if="slug === 'editorial-pizza'"
    />

    <!-- Lazy prefix code-splits Movement 02 into an independent async chunk -->
    <LazyMovementsDesign02Design02Landing v-else-if="slug === 'moes-nails'" />
  </main>
</template>
