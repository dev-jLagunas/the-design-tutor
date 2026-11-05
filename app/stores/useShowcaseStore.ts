import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import type {
  MovementDefinition,
  ViewMode,
  MovementSections,
  ClientBrief,
  CaseStudyRationale,
} from "~/types/movement";
import type { DesignMovementPayload } from "~/types/schema";

import { editorialPizzaMovement } from "~/content/movements/editorial_pizza";
import { moesNailsMovement } from "~/content/movements/design02_moes_nails";
import { sunpunchMovement } from "~/content/movements/design03_max_sunglasses";

export interface MovementMetaCard {
  id: string;
  slug: string;
  vol: string;
  edition: string;
  category: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

// 1. Single source of truth registry for complete movement definitions
const movementRegistry: Record<
  string,
  MovementDefinition | DesignMovementPayload
> = {
  "editorial-pizza": editorialPizzaMovement,
  "moes-nails": moesNailsMovement,
  "sunpunch-eyewear": sunpunchMovement,
};

// 2. Card catalog metadata for the homepage index
const catalogMeta: MovementMetaCard[] = [
  {
    id: "editorial-noir-foundry",
    slug: "editorial-pizza",
    vol: "Style 01",
    edition: "October 31, 2026",
    category: "Editorial",
    title: "Editorial Noir Foundry Pizza Bar",
    description:
      "Bold serif headlines, raw flash photography, and a dark tactile grid designed for a late-night pizza counter and vinyl bar in Katamachi.",
    image: "/images/design01/design-01-screenshot.webp",
    icon: "lucide:disc",
  },
  {
    id: "warm-organic-moes-nails",
    slug: "moes-nails",
    vol: "Style 02",
    edition: "November 2026",
    category: "Minimalism",
    title: "Warm Organic Minimalism Moe's Nails",
    description:
      "Linen textures, soft rounded geometry, and calm Japanese editorial typography built for an intimate home nail studio in Hakusan.",
    image: "/images/design02/design02-screenshot.webp",
    icon: "lucide:sparkles",
  },
  {
    id: "pop-maximalism-sunpunch",
    slug: "sunpunch-eyewear",
    vol: "Style 03",
    edition: "November 2026",
    category: "Maximalism",
    title: "Pop Maximalism SUNPUNCH",
    description:
      "An electric, high-voltage e-commerce experience driven by acid citrus tones, chunky oversized type, and unapologetic layout density for a direct-to-consumer California eyewear label.",
    image: "/images/design03/design03-screenshot.webp",
    icon: "lucide:glasses",
  },
];

export const useShowcaseStore = defineStore("showcase", () => {
  const route = useRoute();
  const router = useRouter();
  const isLoading = ref<boolean>(false);
  const currentMovement = ref<MovementDefinition | null>(null);
  const activeMode = ref<ViewMode>("edu");
  const isBriefOpen = ref<boolean>(false);
  const isCaseStudyOpen = ref<boolean>(false);

  // Expose catalog cards
  const allMovements = computed(() => catalogMeta);

  // Sync mode whenever URL query changes during client-side navigation
  watch(
    () => route.query.view,
    (newView) => {
      if (newView === "live" || newView === "edu") {
        activeMode.value = newView;
      }
    },
    { immediate: true },
  );

  // Active section data switching based on HUD mode
  const activeSections = computed<MovementSections | null>(() => {
    if (!currentMovement.value) return null;
    return activeMode.value === "edu"
      ? currentMovement.value.educational
      : currentMovement.value.live;
  });

  // Client Brief getter
  const activeBrief = computed<ClientBrief | null>(() => {
    return currentMovement.value?.brief ?? null;
  });

  // Case study / Designer rationale getter
  const activeCaseStudy = computed<CaseStudyRationale | null>(() => {
    return currentMovement.value?.caseStudy ?? null;
  });

  const isEduMode = computed(() => activeMode.value === "edu");
  const isLiveMode = computed(() => activeMode.value === "live");

  function loadMovement(slug: string, explicitView?: ViewMode) {
    const movement = movementRegistry[slug];
    if (movement) {
      currentMovement.value = movement as MovementDefinition;
    } else {
      console.warn(`Movement with slug "${slug}" not found in registry.`);
      currentMovement.value = null;
    }

    // Determine target mode: parameter > current URL query > fallback "edu"
    const targetView =
      explicitView ||
      (route.query.view === "live" || route.query.view === "edu"
        ? (route.query.view as ViewMode)
        : "edu");

    activeMode.value = targetView;
  }

  function setMode(mode: ViewMode) {
    activeMode.value = mode;
    router.replace({
      query: {
        ...route.query,
        view: mode,
      },
    });
  }

  function toggleMode() {
    setMode(activeMode.value === "edu" ? "live" : "edu");
  }

  function openBrief() {
    isBriefOpen.value = true;
  }

  function closeBrief() {
    isBriefOpen.value = false;
  }

  function toggleBrief() {
    isBriefOpen.value = !isBriefOpen.value;
  }

  function openCaseStudy() {
    isCaseStudyOpen.value = true;
  }

  function closeCaseStudy() {
    isCaseStudyOpen.value = false;
  }

  function toggleCaseStudy() {
    isCaseStudyOpen.value = !isCaseStudyOpen.value;
  }
  function startLoading() {
    isLoading.value = true;
  }

  function stopLoading() {
    isLoading.value = false;
  }
  // Random Style Navigator
  function navigateToRandomMovement() {
    const availableSlugs = catalogMeta.map((item) => item.slug);

    if (availableSlugs.length === 0) {
      router.push("/styles/editorial-pizza?view=live");
      return;
    }

    // Trigger instant loading UI on click
    startLoading();

    const randomIndex = Math.floor(Math.random() * availableSlugs.length);
    const chosenSlug = availableSlugs[randomIndex];

    router.push(`/styles/${chosenSlug}?view=live`);
  }
  return {
    allMovements,
    currentMovement,
    activeMode,
    isBriefOpen,
    isCaseStudyOpen,
    activeSections,
    activeBrief,
    activeCaseStudy,
    isEduMode,
    isLiveMode,
    loadMovement,
    setMode,
    toggleMode,
    openBrief,
    closeBrief,
    toggleBrief,
    openCaseStudy,
    closeCaseStudy,
    toggleCaseStudy,
    isLoading,
    startLoading,
    stopLoading,
    navigateToRandomMovement,
  };
});
