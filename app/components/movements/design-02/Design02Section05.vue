<!-- components/movements/design-02/Design02Section05.vue -->
<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import type { UniversalItem, UniversalSectionBlock } from "~/types/schema";

interface Props {
  data?: UniversalSectionBlock;
  isEdu?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  data: () =>
    ({
      id: "booking",
      title: "",
      items: [],
    }) as unknown as UniversalSectionBlock,
  isEdu: false,
});

const sectionRef = ref<HTMLElement | null>(null);
const copiedKey = ref<string | null>(null);

const rawPrefill = computed(() => {
  if (props.isEdu) {
    return (
      (props.data as any)?.prefillMessage ||
      ":root {\n  --color-bg: #fbf8f4;\n  --color-surface: #f4ece1;\n  --color-text: #2d2724;\n  --accent-pink: #de8698;\n  --accent-yellow: #e5ac44;\n  --accent-orange: #e08568;\n  --accent-green: #7e9677;\n  --radius-pill: 9999px;\n}"
    );
  }
  return (
    (props.data as any)?.prefillMessage ||
    "【予約・相談希望】\n氏名：\n希望メニュー：\n希望日時：第1希望 (月/日 時〜) / 第2希望 (月/日 時〜)\nオフの有無：あり / なし\n備考・爪のお悩み："
  );
});

const copyText = async (text: string, key: string) => {
  if (typeof navigator === "undefined" || !navigator.clipboard) return;
  try {
    await navigator.clipboard.writeText(text);
    copiedKey.value = key;
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null;
    }, 2400);
  } catch (err) {
    console.error("Copy failed", err);
  }
};

const handlePrimaryClick = () => {
  if (props.isEdu) {
    copyText(rawPrefill.value, "primary-action");
    return;
  }
  const href =
    props.data?.primaryAction?.href || "https://line.me/R/ti/p/@moesnails";
  if (typeof window !== "undefined") {
    window.open(href, "_blank", "noopener,noreferrer");
  }
};

const resolveItemAction = (item: UniversalItem) => {
  const meta = item.metadata || {};
  if (meta.actionType === "copy" || props.isEdu) {
    const payload =
      (meta.copyPayload as string) ||
      (meta.value as string) ||
      item.description ||
      "";
    copyText(payload, item.id || "item");
  } else if (meta.actionType === "tel") {
    if (typeof window !== "undefined") {
      window.location.href = `tel:${meta.value || "076-200-XXXX"}`;
    }
  } else if (meta.value && typeof window !== "undefined") {
    window.open(meta.value as string, "_blank", "noopener,noreferrer");
  }
};

let gsap: any = null;
let gsapCtx: any = null;

const initAnimations = async () => {
  if (import.meta.server || !sectionRef.value) return;

  const [gsapModule, scrollModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap = gsapModule.gsap;
  gsap.registerPlugin(scrollModule.ScrollTrigger);

  await nextTick();
  gsapCtx?.revert();

  gsapCtx = gsap.context(() => {
    const headerNodes = sectionRef.value?.querySelectorAll(
      ".scoped-eyebrow, .scoped-title, .scoped-squiggle, .scoped-description, .scoped-vertical",
    );

    if (headerNodes && headerNodes.length > 0) {
      gsap.fromTo(
        headerNodes,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.value?.querySelector(".editorial-heading"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }

    const stageBody = sectionRef.value?.querySelector(
      ".section-terminal-stage",
    );
    if (stageBody) {
      gsap.fromTo(
        stageBody,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stageBody,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }
  }, sectionRef.value);
};

watch(
  () => [props.data, props.isEdu],
  () => initAnimations(),
  { deep: true },
);

onMounted(initAnimations);
onBeforeUnmount(() => {
  gsapCtx?.revert();
});
</script>

<template>
  <section
    v-if="data"
    ref="sectionRef"
    :id="data.id || 'booking'"
    class="editorial-booking-section"
  >
    <div class="editorial-shell">
      <!-- =====================================================================
           1. STANDARDIZED SECTION HEADER (Identical Scaffolding)
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow scoped-eyebrow">
              <span>{{
                isEdu
                  ? "05 // FRONT-END CHEAT SHEET"
                  : data.badge || "完全予約制・即日LINE受付"
              }}</span>
            </span>
          </div>

          <h2 class="section-title font-display scoped-title">
            <span>{{ data.title }}</span>
          </h2>

          <div class="header-squiggle-wrap scoped-squiggle" aria-hidden="true">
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

          <p
            v-if="data.description"
            class="section-description font-body text-secondary scoped-description"
          >
            {{ data.description }}
          </p>
        </div>

        <div class="heading-right-flank d-desktop-only">
          <div class="vertical-eyebrow-spine">
            <span
              class="vertical-eyebrow-text font-display vertical-text scoped-vertical"
            >
              {{ isEdu ? "TECHNICAL TOKENS" : "予約帖・連絡所" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. SHARED UNIFIED 2-COLUMN TERMINAL STAGE (Identical DOM Structure)
           Left: Primary Focus Card | Right: 4-Item Contextual Grid
           ===================================================================== -->
      <div class="section-terminal-stage">
        <div class="unified-terminal-layout">
          <!-- Left Column: Primary Focus Sanctuary Card -->
          <div class="terminal-focus-frame">
            <div class="mag-scallop-crest" aria-hidden="true">
              <svg viewBox="0 0 320 54" fill="none" class="mag-scallop">
                <path
                  d="M2 42C12 28 24 28 34 42C44 28 56 28 66 42C76 28 88 28 98 42C108 28 120 28 130 42C140 28 152 28 162 42C172 28 184 28 194 42C204 28 216 28 226 42C236 28 248 28 258 42C268 28 280 28 290 42C300 28 312 28 318 42"
                  stroke="var(--accent-yellow)"
                  stroke-width="2.6"
                  stroke-linecap="round"
                />
              </svg>
            </div>

            <div class="terminal-card-inner">
              <div class="focus-hub-header">
                <div class="hub-brand-cluster">
                  <div class="hub-symbol-pill">
                    <Icon
                      :name="isEdu ? 'lucide:code-2' : 'lucide:message-circle'"
                      class="hub-symbol-icon"
                    />
                  </div>
                  <div>
                    <h3 class="hub-title font-display text-primary">
                      {{
                        isEdu ? "System Token Manifest" : "公式LINEかんたん予約"
                      }}
                    </h3>
                    <span
                      class="hub-status-sub font-body caption-text text-secondary"
                    >
                      {{
                        isEdu
                          ? "CSS Variables & Architecture"
                          : "LINE Official &middot; 24時間受付 / 1対1トーク"
                      }}
                    </span>
                  </div>
                </div>

                <span class="pill-outline eyebrow-text text-pink">
                  <span class="status-dot status-dot--pink"></span>
                  {{ isEdu ? "PRODUCTION READY" : "即日応答受付中" }}
                </span>
              </div>

              <!-- Console Window -->
              <div class="console-wrapper">
                <div class="console-label-row">
                  <span class="eyebrow-text text-muted">
                    {{
                      isEdu
                        ? "ROOT DESIGN SYSTEM TOKENS"
                        : "LINE送信テンプレート (ワンタップでコピー)"
                    }}
                  </span>
                  <button
                    type="button"
                    class="console-copy-btn caption-text"
                    @click="copyText(rawPrefill, 'console-main')"
                  >
                    <Icon
                      :name="
                        copiedKey === 'console-main'
                          ? 'lucide:check'
                          : 'lucide:copy'
                      "
                      class="copy-btn-icon"
                    />
                    <span>{{
                      copiedKey === "console-main"
                        ? isEdu
                          ? "COPIED"
                          : "コピー完了"
                        : isEdu
                          ? "COPY TOKENS"
                          : "定型文をコピー"
                    }}</span>
                  </button>
                </div>

                <div class="console-text-window font-body">
                  <pre class="template-pre">{{ rawPrefill }}</pre>
                </div>
              </div>

              <!-- Terminal Primary Action -->
              <div class="terminal-action-cluster">
                <button
                  type="button"
                  class="btn-pink-soft full-width-mobile terminal-primary-btn"
                  @click="handlePrimaryClick"
                >
                  <Icon
                    :name="
                      isEdu
                        ? copiedKey === 'primary-action'
                          ? 'lucide:check'
                          : 'lucide:copy'
                        : 'lucide:external-link'
                    "
                    class="action-btn-icon"
                  />
                  <span>{{
                    isEdu
                      ? copiedKey === "primary-action"
                        ? "COPIED TO CLIPBOARD"
                        : data.primaryAction?.label || "COPY DESIGN TOKENS"
                      : data.primaryAction?.label || "公式LINEで予約・相談する"
                  }}</span>
                </button>

                <p
                  v-if="data.body"
                  class="terminal-guidance-note font-body caption-text text-secondary"
                >
                  {{ data.body }}
                </p>
              </div>
            </div>
          </div>

          <!-- Right Column: 4-Item Contextual Cards Grid -->
          <div class="terminal-items-column">
            <div class="items-column-header">
              <span class="eyebrow-text text-muted">
                {{
                  isEdu
                    ? "SPECIFICATION MODULES // 4 CORE AREAS"
                    : "DIRECT CONTACT CHANNELS // 各種お問い合わせ"
                }}
              </span>
            </div>

            <div class="items-card-stack">
              <article
                v-for="(item, idx) in data.items"
                :key="item.id || idx"
                class="channel-card-tile"
              >
                <div
                  class="channel-icon-avatar"
                  :class="`text-${item.metadata?.accent || 'pink'}`"
                >
                  <Icon
                    :name="
                      isEdu
                        ? idx === 0
                          ? 'lucide:palette'
                          : idx === 1
                            ? 'lucide:type'
                            : idx === 2
                              ? 'lucide:shapes'
                              : 'lucide:sparkles'
                        : idx === 0
                          ? 'lucide:message-circle'
                          : idx === 1
                            ? 'lucide:phone'
                            : idx === 2
                              ? 'lucide:mail'
                              : 'lucide:map-pin'
                    "
                    class="channel-icon"
                  />
                </div>

                <div class="channel-meta-body">
                  <div class="channel-headline-row">
                    <span class="channel-name font-display text-primary">
                      {{ item.title }}
                    </span>
                    <span
                      class="pill-outline eyebrow-text"
                      :class="`text-${item.metadata?.accent || 'pink'}`"
                    >
                      {{ item.badge || item.status || "INFO" }}
                    </span>
                  </div>

                  <p class="channel-desc font-body caption-text text-secondary">
                    {{ item.description }}
                  </p>

                  <!-- Checklist features if present -->
                  <ul
                    v-if="item.features?.length"
                    class="item-features-list font-body caption-text"
                  >
                    <li v-for="(feat, fIdx) in item.features" :key="fIdx">
                      <Icon name="lucide:check" class="check-icon" />
                      <span>{{ feat }}</span>
                    </li>
                  </ul>

                  <!-- Bottom Interactive Trigger Row -->
                  <div class="channel-interactive-row">
                    <span
                      v-if="item.metadata?.displayValue"
                      class="interactive-val font-body text-primary"
                    >
                      {{ item.metadata.displayValue }}
                    </span>

                    <button
                      type="button"
                      class="channel-action-chip font-body caption-text"
                      @click="resolveItemAction(item)"
                    >
                      <Icon
                        :name="
                          copiedKey === (item.id || String(idx))
                            ? 'lucide:check'
                            : isEdu || item.metadata?.actionType === 'copy'
                              ? 'lucide:copy'
                              : item.metadata?.actionType === 'tel'
                                ? 'lucide:phone-call'
                                : 'lucide:arrow-up-right'
                        "
                        class="chip-icon"
                      />
                      <span>{{
                        copiedKey === (item.id || String(idx))
                          ? isEdu
                            ? "COPIED"
                            : "コピー済"
                          : isEdu
                            ? "COPY SPEC"
                            : item.metadata?.actionType === "tel"
                              ? "発信 / コピー"
                              : item.metadata?.actionType === "map"
                                ? "マップを開く"
                                : "コピー"
                      }}</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>

      <!-- Footnote Colophon -->
      <footer class="editorial-footer">
        <p v-if="data.subtitle" class="caption-text text-secondary font-body">
          {{ data.subtitle }}
        </p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
@import "~/assets/css/design-02/theme.css";

/* Section Base Canvas */
.editorial-booking-section {
  position: relative;
  background-color: transparent;
  padding-block: var(--space-12) var(--space-16);
  box-sizing: border-box;
}

.editorial-shell {
  width: min(1300px, calc(100% - var(--space-6)));
  margin-inline: auto;
  box-sizing: border-box;
}

/* =============================================================================
   1. SECTION HEADING (Standard Design System Pattern)
   ============================================================================= */
.editorial-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-8);
  padding-bottom: var(--space-8);
}

.heading-main {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 760px;
}

.badge-row {
  display: flex;
  align-items: center;
}

.section-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 14px;
  background-color: var(--accent-yellow);
  color: var(--color-card);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: var(--line-height-normal);
}

.section-title {
  margin: 0;
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  line-height: var(--line-height-normal);
  color: var(--color-text);
  word-break: break-word;
}

.section-description {
  max-width: 540px;
  margin: 0;
  font-size: var(--text-base);
  line-height: var(--line-height-normal);
}

.header-squiggle-wrap {
  width: 140px;
}

.heading-right-flank {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--space-1);
}

.vertical-eyebrow-spine {
  display: flex;
  align-items: flex-start;
}

.vertical-eyebrow-text {
  font-size: var(--text-base);
  letter-spacing: 0.26em;
  color: var(--accent-pink);
  line-height: var(--line-height-normal);
}

/* =============================================================================
   2. UNIFIED 2-COLUMN TERMINAL STAGE (Identical Across Live & Edu)
   ============================================================================= */
.section-terminal-stage {
  position: relative;
  width: 100%;
}

.unified-terminal-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

/* Left Column: Primary Focus Frame */
.terminal-focus-frame {
  position: relative;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: transparent;
  padding: var(--space-6);
  box-shadow: 0 4px 24px rgba(45, 39, 36, 0.02);
  box-sizing: border-box;
}

.mag-scallop-crest {
  position: absolute;
  top: -24px;
  left: -20px;
  width: 160px;
  z-index: 4;
  pointer-events: none;
}

.mag-scallop {
  width: 100%;
  height: auto;
  display: block;
}

.terminal-card-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.focus-hub-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.hub-brand-cluster {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.hub-symbol-pill {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--accent-green);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.hub-symbol-icon {
  width: 22px;
  height: 22px;
}

.hub-title {
  margin: 0;
  font-size: var(--text-xl);
  line-height: var(--line-height-tight);
}

/* Console Window */
.console-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.console-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.console-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 4px 12px;
  color: var(--accent-pink);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.console-copy-btn:hover {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
}

.copy-btn-icon {
  width: 13px;
  height: 13px;
}

.console-text-window {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  padding: var(--space-4);
  overflow-x: auto;
}

.template-pre {
  margin: 0;
  font-family: inherit;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text);
  white-space: pre-wrap;
  word-break: break-word;
}

.terminal-action-cluster {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-2);
}

.terminal-primary-btn {
  padding: 14px 24px;
  font-size: var(--text-sm);
}

.action-btn-icon {
  width: 16px;
  height: 16px;
}

.terminal-guidance-note {
  margin: 0;
  line-height: 1.6;
}

/* Right Column: 4-Item Contextual Grid */
.terminal-items-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.items-column-header {
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
}

.items-card-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.channel-card-tile {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: transparent;
  transition:
    border-color var(--transition-smooth),
    transform var(--transition-smooth);
}

.channel-card-tile:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
}

.channel-icon-avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.channel-icon {
  width: 18px;
  height: 18px;
}

.channel-meta-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
}

.channel-headline-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.channel-name {
  font-size: var(--text-base);
  line-height: var(--line-height-tight);
}

.channel-desc {
  margin: 0;
  line-height: var(--line-height-normal);
}

.item-features-list {
  list-style: none;
  margin: var(--space-2) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-features-list li {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-secondary);
}

.check-icon {
  width: 13px;
  height: 13px;
  color: var(--accent-pink);
  flex-shrink: 0;
}

.channel-interactive-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  padding-top: var(--space-2);
}

.interactive-val {
  font-size: var(--text-sm);
  font-weight: 600;
}

.channel-action-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 2px 10px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.channel-action-chip:hover {
  background: rgba(222, 134, 152, 0.1);
  border-color: var(--accent-pink);
  color: var(--accent-pink);
}

.chip-icon {
  width: 12px;
  height: 12px;
}

.editorial-footer {
  text-align: center;
  padding-top: var(--space-8);
}

/* =============================================================================
   3. RESPONSIVE UTILITIES
   ============================================================================= */
@media (min-width: 1024px) {
  .d-desktop-only {
    display: flex !important;
  }
}

@media (max-width: 1023px) {
  .d-desktop-only {
    display: none !important;
  }

  .unified-terminal-layout {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }

  .mag-scallop-crest {
    width: 130px;
    top: -16px;
    left: -12px;
  }
}

@media (max-width: 767px) {
  .channel-card-tile {
    grid-template-columns: 1fr;
  }

  .full-width-mobile {
    width: 100%;
  }
}
</style>
