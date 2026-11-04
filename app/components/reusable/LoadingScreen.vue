<!-- app/components/reusable/LoadingScreen.vue -->
<script setup lang="ts">
import { useShowcaseStore } from "~/stores/useShowcaseStore";

const store = useShowcaseStore();
</script>

<template>
  <Transition name="fade-screen">
    <div
      v-if="store.isLoading"
      class="loading-screen-root cover-absolute bg-dots no-select"
      role="status"
      aria-live="polite"
    >
      <div class="loader-container relative">
        <!-- Row 1: LOADING (Gold) -->
        <div class="loader-row row-start flex-center">
          <div class="loader-word-box relative font-display">
            <span class="word-base">Loading</span>
            <span class="word-fill fill-gold">Loading</span>
          </div>

          <div class="icon-cluster flex-center">
            <Icon name="lucide:asterisk" class="spin-icon text-gold icon-xl" />
            <Icon
              name="lucide:code-2"
              class="spin-icon text-cyan icon-md opacity-60"
            />
            <Icon
              name="lucide:palette"
              class="spin-icon text-coral icon-lg opacity-60"
            />
            <Icon
              name="lucide:layout-panel-left"
              class="spin-icon text-gold icon-md opacity-40 hide-mobile"
            />
            <Icon
              name="lucide:framer"
              class="spin-icon text-cyan icon-lg opacity-40 hide-mobile"
            />
          </div>
        </div>

        <!-- Row 2: DESIGN (Cyan) -->
        <div class="loader-row row-end flex-center">
          <div class="icon-cluster flex-center">
            <Icon
              name="lucide:git-branch"
              class="spin-icon text-coral icon-md opacity-40 hide-mobile"
            />
            <Icon
              name="lucide:pencil-ruler"
              class="spin-icon text-cyan icon-lg opacity-40 hide-mobile"
            />
            <Icon
              name="lucide:box"
              class="spin-icon text-coral icon-md opacity-60"
            />
            <Icon name="lucide:command" class="spin-icon text-cyan icon-xl" />
          </div>

          <div class="loader-word-box relative font-display">
            <span class="word-base">Design</span>
            <span class="word-fill fill-cyan">Design</span>
          </div>
        </div>

        <!-- Row 3: NOW (Coral) -->
        <div class="loader-row row-start flex-center">
          <div class="loader-word-box relative font-display">
            <span class="word-base">Now</span>
            <span class="word-fill fill-coral">Now</span>
          </div>

          <div class="icon-cluster flex-center">
            <Icon name="lucide:component" class="spin-icon text-gold icon-xl" />
            <Icon
              name="lucide:terminal"
              class="spin-icon text-cyan icon-md opacity-60"
            />
            <Icon
              name="lucide:layers"
              class="spin-icon text-coral icon-lg opacity-60"
            />
            <Icon
              name="lucide:cpu"
              class="spin-icon text-cyan icon-lg opacity-40 hide-mobile"
            />
            <Icon
              name="lucide:sparkles"
              class="spin-icon text-gold icon-md opacity-60"
            />
          </div>
        </div>

        <!-- Footer: Tagline / Status -->
        <footer class="loader-footer">
          <p class="tagline-text font-body">
            Preparing design style. Hope you enjoy the breakdown.
          </p>
        </footer>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* ==========================================================================
   ROOT STAGE
   ========================================================================== */
.loading-screen-root {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 99999;
  background-color: var(--shell-surface);
  color: var(--shell-text);
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  padding: var(--space-4) var(--space-3);
  pointer-events: all;
  user-select: none;
  box-sizing: border-box;
}

.loader-container {
  width: 100%;
  max-width: 1600px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-2);
}

/* ==========================================================================
   ALIGNMENT ROWS
   ========================================================================== */
.loader-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  line-height: 1;
}

.row-start {
  justify-content: flex-start;
}

.row-end {
  justify-content: flex-end;
}

/* ==========================================================================
   DISPLAY WORD BOX & WIPING HIGHLIGHT ANIMATION
   ========================================================================== */
.loader-word-box {
  /* Scales comfortably from 320px screens up to ultrawide */
  font-size: clamp(2.75rem, 11vw, 14.5rem);
  line-height: 0.95;
  letter-spacing: -0.04em;
  display: inline-block;
  margin-top: 0.25rem;
  overflow: hidden;
  white-space: nowrap;
  flex-shrink: 1;
}

/* Base visible ghost text */
.word-base {
  display: block;
  color: var(--shell-text);
  opacity: 0.2;
}

/* Wiping color layer */
.word-fill {
  position: absolute;
  inset: 0;
  display: block;
  animation: wipe-highlight 2.8s ease-in-out infinite;
}

.fill-gold {
  color: var(--shell-accent-gold);
}

.fill-cyan {
  color: var(--shell-accent-cyan);
}

.fill-coral {
  color: var(--shell-accent-coral);
}

@keyframes wipe-highlight {
  0% {
    clip-path: inset(100% 0% 0% 0%);
  }
  30% {
    clip-path: inset(0% 0% 0% 0%);
  }
  70% {
    clip-path: inset(0% 0% 0% 0%);
  }
  100% {
    clip-path: inset(0% 0% 100% 0%);
  }
}

/* ==========================================================================
   ICONS & ROTATING AMBIENCE
   ========================================================================== */
.icon-cluster {
  gap: var(--space-2);
  flex-shrink: 0;
}

.spin-icon {
  animation: spin-slow 10s linear infinite;
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Scaled down icon sizes for mobile */
.icon-md {
  font-size: 1.15rem;
}

.icon-lg {
  font-size: 1.5rem;
}

.icon-xl {
  font-size: 2rem;
}

.text-gold {
  color: var(--shell-accent-gold);
}

.text-cyan {
  color: var(--shell-accent-cyan);
}

.text-coral {
  color: var(--shell-accent-coral);
}

.opacity-60 {
  opacity: 0.6;
}

.opacity-40 {
  opacity: 0.4;
}

/* Hide clutter icons strictly under 768px so words take full screen priority */
.hide-mobile {
  display: none;
}

@media (max-width: 480px) {
  /* On compact phones, hide secondary cluster icons so words fit 100% */
  .icon-cluster .opacity-60 {
    display: none;
  }
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.loader-footer {
  margin-top: var(--space-4);
  max-width: 600px;
}

.tagline-text {
  font-size: var(--text-sm);
  line-height: 1.4;
  color: var(--shell-muted);
  animation: fade-pulse 2s ease-in-out infinite alternate;
}

@keyframes fade-pulse {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 1;
  }
}

/* ==========================================================================
   TABLET & DESKTOP SCALE-UP
   ========================================================================== */
@media (min-width: 768px) {
  .loading-screen-root {
    padding: var(--space-6);
  }

  .loader-row {
    gap: var(--space-5);
  }

  .icon-cluster {
    gap: var(--space-4);
  }

  .loader-word-box {
    font-size: clamp(3.5rem, 14vw, 14.5rem);
    margin-top: 1rem;
  }

  .icon-md {
    font-size: 1.5rem;
  }

  .icon-lg {
    font-size: 2.25rem;
  }

  .icon-xl {
    font-size: 3.25rem;
  }

  .tagline-text {
    font-size: var(--text-lg);
  }

  .loader-footer {
    margin-top: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .hide-mobile {
    display: inline-block;
  }

  .icon-xl {
    font-size: 4rem;
  }
}

/* Enter / Exit transitions */
.fade-screen-enter-active,
.fade-screen-leave-active {
  transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-screen-enter-from,
.fade-screen-leave-to {
  opacity: 0;
}
</style>
