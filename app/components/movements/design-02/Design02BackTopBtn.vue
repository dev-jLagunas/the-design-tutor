<!-- components/movements/design-02/Design02BackTopBtn.vue -->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";

interface Props {
  targetSectionSelector?: string;
}

const props = withDefaults(defineProps<Props>(), {
  targetSectionSelector: "#services",
});

const isVisible = ref(false);
let gsap: any = null;
let gsapCtx: any = null;

const scrollToTop = () => {
  if (typeof window === "undefined") return;
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  if (window.location.hash) {
    history.replaceState(null, "", " ");
  }
};

const initTrigger = async () => {
  if (import.meta.server) return;

  const [gsapModule, scrollModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();

  gsapCtx = gsap.context(() => {
    scrollModule.ScrollTrigger.create({
      trigger: props.targetSectionSelector,
      start: "top 80%",
      onEnter: () => {
        isVisible.value = true;
      },
      onLeaveBack: () => {
        isVisible.value = false;
      },
    });
  });
};

onMounted(initTrigger);
onBeforeUnmount(() => {
  gsapCtx?.revert();
});
</script>

<template>
  <Transition name="back-top-fade">
    <button
      v-show="isVisible"
      type="button"
      class="back-top-pill"
      aria-label="ページ最上部へ戻る"
      title="ページ最上部へ戻る"
      @click="scrollToTop"
    >
      <Icon name="lucide:arrow-up" class="back-top-icon" />
      <span class="back-top-kanji font-display">上</span>
    </button>
  </Transition>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

.back-top-pill {
  position: fixed;
  bottom: 24px;
  right: 20px;
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  width: 42px;
  height: 56px;
  padding: 6px 0;
  background-color: rgba(251, 248, 244, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  box-shadow: 0 4px 18px rgba(45, 39, 36, 0.08);
  cursor: pointer;
  color: var(--color-text);
  transition:
    transform var(--transition-smooth),
    border-color var(--transition-smooth),
    box-shadow var(--transition-smooth);
}

.back-top-pill:hover {
  transform: translateY(-3px);
  border-color: var(--accent-pink);
  box-shadow: 0 6px 22px rgba(222, 134, 152, 0.25);
}

.back-top-pill:hover .back-top-icon,
.back-top-pill:hover .back-top-kanji {
  color: var(--accent-pink);
}

.back-top-icon {
  width: 13px;
  height: 13px;
  color: var(--color-text-secondary);
  transition: color var(--transition-smooth);
}

.back-top-kanji {
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: var(--color-text);
  transition: color var(--transition-smooth);
}

/* Visibility Transition */
.back-top-fade-enter-active,
.back-top-fade-leave-active {
  transition:
    opacity 280ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.back-top-fade-enter-from,
.back-top-fade-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.9);
}

@media (max-width: 639px) {
  .back-top-pill {
    bottom: 20px;
    right: 14px;
    width: 38px;
    height: 50px;
  }
}
</style>
