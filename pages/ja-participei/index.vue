<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Valeu por entrar nessa! 🎉</h1>

      <p>
        Agora falta o último passo: <strong>registrar sua participação</strong>. É
        esse registro que faz você contar para a sua unidade na campanha e que
        permite solicitar as <strong>horas complementares</strong> — confira as
        regras da sua instituição.
      </p>

      <h2>O que você vai precisar</h2>
      <ol>
        <li>Sua <strong>matrícula</strong>.</li>
        <li>Sua <strong>unidade</strong>, para escolher o time certo.</li>
        <li>
          Um <strong>registro de participação</strong>: uma selfie no local,
          foto do comprovante ou da pulseira. Serve qualquer um.
        </li>
      </ol>

      <div class="campaign-callout">
        <strong>Não conseguiu doar?</strong> Sua participação conta do mesmo
        jeito. Se você fez nossa pré-triagem, o comprovante dela já serve de
        registro — basta seguir pelo link que apareceu no resultado.
      </div>

      <p class="campaign-note">
        Se você permitir o acesso à sua localização no momento do registro,
        conseguimos confirmar automaticamente que você esteve num banco de
        sangue. Não é obrigatório: o registro funciona sem isso.
      </p>
    </div>

    <div class="campaign-actions">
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

function goToCopa() {
  window.location.href = new URL(
    `/competition/${config.public.copaSlug}/register`,
    config.public.copaHemocione as string,
  ).toString();
}

useHead({ title: "Registrar participação — Campanha YDUQS" });
</script>
