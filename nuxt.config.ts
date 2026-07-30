export default defineNuxtConfig({
  devtools: { enabled: true },

  routeRules: {
    "/": { prerender: true },

    // A campanha de 2025 era divulgada como 4 links, um por marca. Este ano o
    // YDUQS pediu um link so, e a marca saiu da URL — mas os links antigos
    // ainda circulam, entao redirecionam para a home em vez de dar 404.
    "/estacio": { redirect: { to: "/", statusCode: 301 } },
    "/estacio/**": { redirect: { to: "/", statusCode: 301 } },
    "/wyden": { redirect: { to: "/", statusCode: 301 } },
    "/wyden/**": { redirect: { to: "/", statusCode: 301 } },
    "/idomed": { redirect: { to: "/", statusCode: 301 } },
    "/idomed/**": { redirect: { to: "/", statusCode: 301 } },
    "/ibmec": { redirect: { to: "/", statusCode: 301 } },
    "/ibmec/**": { redirect: { to: "/", statusCode: 301 } },
  },

  modules: ["@nuxt/image", "@nuxt/fonts"],

  css: [
    "~/assets/css/global.css",
    "~/assets/css/transitions.css",
    "~/assets/css/page.css",
  ],

  runtimeConfig: {
    public: {
      copaHemocione: process.env.COPA_HEMOCIONE || "https://copa.hemocione.com.br",
      // TODO(A1): trocar pelo slug real da copa cadastrada pelo Lucas.
      copaSlug: process.env.COPA_SLUG || "trote-solidario-yduqs-20262",
      possoDoar: process.env.POSSO_DOAR || "https://possodoar.hemocione.com.br",
      subscriptionBase:
        process.env.SUBSCRIPTION_BASE || "https://eventos.hemocione.com.br",
      ondeDoar: process.env.ONDE_DOAR || "https://ondedoar.hemocione.com.br",
    },
  },

  app: {
    pageTransition: {
      name: "fade",
      mode: "out-in",
    },
  },
});
