// plugins/route-loading.client.ts
import { useShowcaseStore } from "~/stores/useShowcaseStore";

export default defineNuxtPlugin((nuxtApp) => {
  const store = useShowcaseStore();

  nuxtApp.hook("page:start", () => {
    const route = useRoute();
    // Only show loading screen when heading into a style movement
    if (route.path.startsWith("/styles")) {
      store.startLoading();
    }
  });

  nuxtApp.hook("page:finish", () => {
    // Brief delay so Nuxt renders child components before revealing
    setTimeout(() => {
      store.stopLoading();
    }, 1000);
  });
});
