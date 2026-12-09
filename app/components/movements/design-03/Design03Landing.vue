<!-- components/movements/design-03/Design03Landing.vue -->
<script setup lang="ts">
import "~/assets/css/design-03/theme.css";
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useShowcaseStore } from "~/stores/useShowcaseStore";
import TheNavbar from "./TheNavbar.vue";
import TheHero from "./TheHero.vue";
import Section01 from "./Section01.vue";

gsap.registerPlugin(ScrollTrigger);

const store = useShowcaseStore();
const sections = computed(() => store.activeSections as any);

export type CanvasBg =
  | "bg-sanctuary"
  | "bg-blue"
  | "bg-yellow"
  | "bg-pink"
  | "bg-lime";

const globalCanvas = ref<CanvasBg>("bg-sanctuary");
const mainStageRef = ref<HTMLElement | null>(null);
let scrollCtx: gsap.Context | null = null;

const initDeckTransitions = () => {
  if (!mainStageRef.value) return;

  scrollCtx = gsap.context(() => {
    const layers = gsap.utils.toArray<HTMLElement>(".scroll-deck-layer");

    layers.forEach((layer, idx) => {
      if (idx === layers.length - 1) return;

      const stage = layer.querySelector<HTMLElement>(".scroll-deck-stage");
      if (!stage) return;

      const scatterItems =
        stage.querySelectorAll<HTMLElement>("[data-exit-dir]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: layer,
          start: () => {
            const fitsInViewport = layer.offsetHeight <= window.innerHeight;
            if (fitsInViewport) {
              return idx === 0
                ? `top ${Math.max(0, layer.offsetTop)}px`
                : "top top";
            }
            return "bottom bottom";
          },
          end: "+=65%",
          pin: true,
          pinSpacing: false,
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      if (scatterItems.length > 0) {
        scatterItems.forEach((item, itemIdx) => {
          const dir = item.dataset.exitDir === "right" ? 1 : -1;
          const tilt = dir * (3 + (itemIdx % 2) * 2.5);

          // Travel full viewport width + buffer so even narrow cards clear the screen completely
          tl.fromTo(
            item,
            {
              x: 0,
              yPercent: 0,
              rotation: 0,
              autoAlpha: 1,
            },
            {
              x: () => dir * (window.innerWidth + 160 + (itemIdx % 3) * 45),
              yPercent: (itemIdx % 2 === 0 ? -1 : 1) * 6,
              rotation: tilt,
              autoAlpha: 0,
              ease: "none",
              immediateRender: false,
            },
            0,
          );
        });
      } else {
        const goesRight = idx % 2 === 0;
        tl.fromTo(
          stage,
          {
            xPercent: 0,
            rotation: 0,
            autoAlpha: 1,
          },
          {
            xPercent: goesRight ? 105 : -105,
            rotation: goesRight ? 2.5 : -2.5,
            autoAlpha: 0,
            ease: "none",
            immediateRender: false,
          },
          0,
        );
      }
    });
  }, mainStageRef.value);
};

onMounted(async () => {
  await nextTick();
  setTimeout(() => {
    initDeckTransitions();
    ScrollTrigger.refresh();
  }, 120);
});

onBeforeUnmount(() => {
  if (scrollCtx) {
    scrollCtx.revert();
  }
});
</script>

<template>
  <div v-if="sections" :class="['sunpunch-landing-root', globalCanvas]">
    <div class="halftone-overlay" aria-hidden="true"></div>

    <TheNavbar v-model:canvas="globalCanvas" />

    <main ref="mainStageRef" class="landing-main-stage">
      <!-- LAYER 00: HERO (Pinned while individual bento boxes scatter completely off-screen) -->
      <div class="scroll-deck-layer" style="z-index: 10">
        <div class="scroll-deck-stage">
          <TheHero />
        </div>
      </div>

      <!-- LAYER 01: SECTION 01 (Rises cleanly over the cleared Hero layer) -->
      <div class="scroll-deck-layer" style="z-index: 20">
        <div class="scroll-deck-stage">
          <Section01 />
        </div>
      </div>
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
  overflow-x: clip;
}

.scroll-deck-layer {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.scroll-deck-stage {
  width: 100%;
  will-change: transform, opacity;
  transform-origin: center bottom;
}
</style>
