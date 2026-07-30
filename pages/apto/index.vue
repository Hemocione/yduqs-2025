<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Você está apto! E agora?</h1>

      <p>
        Suas respostas indicam que você pode doar. Bora combinar os detalhes pra
        o dia dar certo.
      </p>

      <h2>Antes de ir</h2>
      <ol>
        <li>Leve um <strong>documento oficial com foto</strong>.</li>
        <li>
          <strong>Não vá em jejum.</strong> Faça uma refeição leve e evite
          gordura nas 4 horas anteriores.
        </li>
        <li>Beba bastante água e durma pelo menos 6 horas na noite anterior.</li>
        <li>Se puder, ligue antes pra confirmar o horário de coleta.</li>
      </ol>

      <h2>Depois de doar</h2>
      <p>
        Volte aqui e <strong>registre sua participação</strong>. É esse registro
        que faz sua doação contar para a sua unidade na campanha e que permite
        solicitar as horas complementares.
      </p>

      <div class="campaign-callout">
        <strong>Não conseguiu doar no dia?</strong> Acontece — a triagem oficial
        é mais rigorosa que a nossa pré-triagem. Registre sua participação de
        qualquer forma: ela conta.
      </div>

      <p v-if="comprovanteUrl" class="campaign-note">
        Guarde o
        <a :href="comprovanteUrl" target="_blank" rel="noopener">
          comprovante da sua pré-triagem </a
        >. Ele serve como registro caso você não consiga doar.
      </p>
    </div>

    <div class="campaign-actions">
      <CardButton label="Encontrar um banco de sangue" @click="goToOndeDoar" />
      <CardButton
        label="Registrar minha participação"
        icon="/images/check.svg"
        @click="goToCopa"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const route = useRoute();

// O can-donate manda o link do comprovante da pre-triagem na query.
const comprovanteUrl = computed(() => {
  const raw = route.query.comprovante;
  return typeof raw === "string" && raw.startsWith("https://") ? raw : null;
});

function goToOndeDoar() {
  window.location.href = config.public.ondeDoar as string;
}

function goToCopa() {
  window.location.href = new URL(
    `/competition/${config.public.copaSlug}/register`,
    config.public.copaHemocione as string,
  ).toString();
}

useHead({ title: "Próximos passos — Campanha YDUQS" });
</script>
