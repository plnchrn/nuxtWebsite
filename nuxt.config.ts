// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/icon"],
  eslint: {
    // опции, например checker: true для проверки в dev
  },
  css: ["@/assets/styles/main.scss"],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use '~/assets/styles/variables' as *;
            @use '~/assets/styles/typography' as *;\n
          `,
        },
      },
    },
  },
  icon: {
    provider: "none",
    class: "icon",
    customCollections: [
      {
        prefix: "base",
        dir: "./assets/icons/base",
      },
    ],
  },
});
