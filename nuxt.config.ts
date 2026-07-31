/**
 * Este site nao tem ambiente de dev proprio: so existe em producao. Para poder
 * testar o fluxo inteiro contra os servicos de DEV, as URLs sao derivadas do
 * VERCEL_ENV — mesmo padrao que competitions e can-donate ja usam.
 *
 * production  -> aponta para os servicos de producao
 * preview/dev -> aponta para os servicos .d.hemocione.com.br
 *
 * Qualquer uma pode ser sobrescrita por env var, entao nao e preciso editar
 * codigo para apontar um deploy especifico para outro lugar.
 */
const isProduction = process.env.VERCEL_ENV === "production";

const hosts = isProduction
  ? {
      copa: "https://copa.hemocione.com.br",
      copaSlug: "trote-solidario-yduqs-20262",
      possoDoar: "https://possodoar.hemocione.com.br",
      eventos: "https://eventos.hemocione.com.br",
      ondeDoar: "https://ondedoar.hemocione.com.br",
    }
  : {
      copa: "https://copa.d.hemocione.com.br",
      copaSlug: "trote-solidario-yduqs-20262",
      possoDoar: "https://possodoar.d.hemocione.com.br",
      eventos: "https://eventos.d.hemocione.com.br",
      ondeDoar: "https://ondedoar.d.hemocione.com.br",
    };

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
      copaHemocione: process.env.COPA_HEMOCIONE || hosts.copa,
      // TODO(A1): trocar pelo slug real da copa de PRODUCAO quando o Lucas
      // confirmar. O slug de dev abaixo e o cadastrado para teste.
      copaSlug: process.env.COPA_SLUG || hosts.copaSlug,
      possoDoar: process.env.POSSO_DOAR || hosts.possoDoar,
      subscriptionBase: process.env.SUBSCRIPTION_BASE || hosts.eventos,
      ondeDoar: process.env.ONDE_DOAR || hosts.ondeDoar,
    },
  },

  app: {
    pageTransition: {
      name: "fade",
      mode: "out-in",
    },
  },
});
