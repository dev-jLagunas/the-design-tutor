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
      ":root {\n  --color-bg: #fbf8f4;\n  --color-surface: #f4ece1;\n  --color-text: #2d2724;\n  --accent-pink: #de8698;\n  --accent-yellow: #e5ac44;\n  --radius-pill: 9999px;\n}"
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
    gsap.from(".editorial-heading", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".editorial-heading",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".unified-terminal-layout", {
      y: 24,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".unified-terminal-layout",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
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
           1. SECTION HEADING
           ===================================================================== -->
      <header class="editorial-heading">
        <div class="heading-main">
          <div class="badge-row">
            <span class="section-eyebrow">
              <span>{{
                isEdu
                  ? "05 // FRONT-END CHEAT SHEET"
                  : data.badge || "完全予約制・即日LINE受付"
              }}</span>
            </span>
          </div>

          <h2 class="section-title font-display">
            <span>{{ data.title }}</span>
          </h2>

          <p
            v-if="data.description"
            class="section-description font-body text-secondary"
          >
            {{ data.description }}
          </p>
        </div>

        <div class="heading-right-flank d-desktop-only">
          <div class="vertical-eyebrow-spine">
            <span class="vertical-eyebrow-text font-display vertical-text">
              {{ isEdu ? "TECHNICAL TOKENS" : "予約帖・連絡所" }}
            </span>
          </div>
        </div>
      </header>

      <!-- =====================================================================
           2. 2-COLUMN MINIMALIST TERMINAL
           Left: Primary Booking CTA & Template | Right: Contact Info List
           ===================================================================== -->
      <div class="unified-terminal-layout">
        <!-- Left: Direct Action Hub -->
        <div class="terminal-focus-frame">
          <div class="hub-header">
            <div>
              <!-- AFTER -->
              <h3 class="hub-title font-display text-primary">
                <span v-if="!isEdu" class="brand-line-tag">
                  <Icon name="simple-icons:line" class="line-logo-icon" />
                  <span class="text-line-brand">LINE</span>
                </span>
                <span>{{
                  isEdu ? "Design System Tokens" : "公式ダイレクト予約"
                }}</span>
              </h3>
              <p class="hub-sub font-body caption-text text-secondary">
                {{
                  isEdu
                    ? "Production CSS Variables"
                    : "1対1トークでデザイン画像のご相談も可能です"
                }}
              </p>
            </div>
          </div>

          <!-- Template Window -->
          <div class="console-box">
            <div class="console-topbar">
              <span class="eyebrow-text text-muted">
                {{ isEdu ? "CSS VARIABLES" : "予約メッセージ定型文" }}
              </span>
              <button
                type="button"
                class="copy-chip font-body caption-text"
                @click="copyText(rawPrefill, 'console-main')"
              >
                <Icon
                  :name="
                    copiedKey === 'console-main'
                      ? 'lucide:check'
                      : 'lucide:copy'
                  "
                  class="chip-icon"
                />
                <span>{{
                  copiedKey === "console-main"
                    ? isEdu
                      ? "COPIED"
                      : "コピー完了"
                    : isEdu
                      ? "COPY"
                      : "文面をコピー"
                }}</span>
              </button>
            </div>

            <pre class="template-code font-body">{{ rawPrefill }}</pre>
          </div>

          <div class="terminal-bottom">
            <button
              type="button"
              class="btn-pink-soft full-width"
              @click="handlePrimaryClick"
            >
              <span>{{
                isEdu
                  ? copiedKey === "primary-action"
                    ? "COPIED TO CLIPBOARD"
                    : data.primaryAction?.label || "COPY DESIGN TOKENS"
                  : data.primaryAction?.label || "公式LINEで予約・相談する"
              }}</span>
              <Icon
                :name="
                  isEdu
                    ? copiedKey === 'primary-action'
                      ? 'lucide:check'
                      : 'lucide:copy'
                    : 'lucide:arrow-right'
                "
                class="btn-icon"
              />
            </button>

            <p
              v-if="data.body"
              class="guidance-note font-body caption-text text-muted"
            >
              {{ data.body }}
            </p>
          </div>
        </div>

        <!-- Right: Uniform Contact Rows -->
        <div class="terminal-items-column">
          <div
            v-for="(item, idx) in data.items"
            :key="item.id || idx"
            class="channel-row"
          >
            <div class="channel-icon-box" aria-hidden="true">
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

            <div class="channel-info">
              <div class="channel-header-row">
                <span class="channel-title font-display text-primary">
                  {{ item.title }}
                </span>
              </div>

              <p class="channel-desc font-body caption-text text-secondary">
                {{ item.description }}
              </p>

              <div class="channel-action-row">
                <span
                  v-if="item.metadata?.displayValue"
                  class="channel-val font-body text-primary"
                >
                  {{ item.metadata.displayValue }}
                </span>

                <button
                  type="button"
                  class="action-link-btn font-body caption-text"
                  @click="resolveItemAction(item)"
                >
                  <span>{{
                    copiedKey === (item.id || String(idx))
                      ? isEdu
                        ? "COPIED"
                        : "コピー完了"
                      : isEdu
                        ? "COPY SPEC"
                        : item.metadata?.actionType === "tel"
                          ? "電話をかける"
                          : item.metadata?.actionType === "map"
                            ? "地図を開く"
                            : "アドレスをコピー"
                  }}</span>
                  <Icon
                    :name="
                      copiedKey === (item.id || String(idx))
                        ? 'lucide:check'
                        : item.metadata?.actionType === 'map'
                          ? 'lucide:external-link'
                          : 'lucide:copy'
                    "
                    class="link-icon"
                  />
                </button>
              </div>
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

.editorial-booking-section {
  position: relative;
  background-color: transparent;
  padding-block: var(--space-12) var(--space-16);
  padding-inline: 0.5rem;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .editorial-booking-section {
    padding-inline: 1.5rem;
  }
}

.editorial-shell {
  width: min(1300px, 100%);
  margin-inline: auto;
  box-sizing: border-box;
}

/* =============================================================================
   1. SECTION HEADING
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
   2. TERMINAL LAYOUT
   ============================================================================= */
.unified-terminal-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

/* Left Card */
.terminal-focus-frame {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: transparent;
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  box-sizing: border-box;
}

.hub-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.hub-title {
  margin: 0;
  font-size: var(--text-xl);
  line-height: var(--line-height-tight);
}

.hub-sub {
  margin: 4px 0 0;
}

.console-box {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.console-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copy-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 3px 10px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.copy-chip:hover {
  background: var(--accent-pink);
  color: #ffffff;
  border-color: var(--accent-pink);
}

.chip-icon {
  width: 12px;
  height: 12px;
}

.template-code {
  margin: 0;
  font-family: inherit;
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--color-text);
  white-space: pre-wrap;
  word-break: break-word;
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}

.terminal-bottom {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-top: var(--space-2);
}

.full-width {
  width: 100%;
}

.btn-icon {
  width: 14px;
  height: 14px;
}

.guidance-note {
  margin: 0;
  line-height: 1.6;
}

/* Right Column Contact Rows */
.terminal-items-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.channel-row {
  display: flex;
  align-items: flex-start;
  justify-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background-color: transparent;
  transition: border-color var(--transition-smooth);
}

.channel-row:hover {
  border-color: var(--color-border-strong);
}

/* Icon strictly neutral espresso tone */
.channel-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.channel-icon {
  width: 16px;
  height: 16px;
}

.channel-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.channel-header-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
}

.channel-title {
  font-size: var(--text-base);
  line-height: var(--line-height-tight);
}

.channel-badge {
  font-size: 11px;
}

.channel-desc {
  margin: 0;
  line-height: var(--line-height-normal);
}

.channel-action-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding-top: var(--space-2);
}

.channel-val {
  font-size: var(--text-xs);
  font-weight: 600;
}

.action-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 3px 10px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.action-link-btn:hover {
  border-color: var(--accent-pink);
  color: var(--accent-pink);
}

.link-icon {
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
    gap: var(--space-4);
  }
}

/* LINE Brand Accent (Official #06C755) */
.brand-line-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  vertical-align: middle;
  margin-right: 4px;
}

.text-line-brand {
  color: #06c755;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.line-logo-icon {
  width: 1.15em;
  height: 1.15em;
  color: #06c755;
}

/* Primary Button Brand Icon */
.btn-label-cluster {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-line-icon {
  width: 15px;
  height: 15px;
  color: #ffffff;
}
</style>
