<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Doar num banco de sangue</h1>

      <p>
        Que bom que você vai até um hemocentro parceiro! Antes de sair de casa,
        vale responder nossa <strong>pré-triagem</strong>: são poucas perguntas e
        ela já te diz se existe algum impedimento comum — jejum, tatuagem
        recente, peso mínimo, esse tipo de coisa.
      </p>

      <div class="campaign-callout">
        <strong>Vale participar de qualquer forma.</strong> Se a pré-triagem
        apontar que você não pode doar agora, você ainda registra sua
        participação e ela conta para a sua unidade. Ninguém fica de fora por
        isso.
      </div>

      <p>
        <strong>Atenção:</strong> a pré-triagem é uma orientação e
        <strong>não substitui</strong> a triagem oficial feita pelo profissional
        de saúde no hemocentro.
      </p>
    </div>

    <div class="campaign-actions">
      <CardButton label="Fazer a pré-triagem" @click="goToPreTriagem" />
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();

function goToPreTriagem() {
  const url = new URL(
    "/integration/competition-participation",
    config.public.possoDoar as string,
  );
  url.searchParams.set("competitionSlug", config.public.copaSlug as string);
  url.searchParams.set("returnPath", "/apto");
  window.location.href = url.toString();
}

useHead({ title: "Doar num banco de sangue — Campanha YDUQS" });
</script>
