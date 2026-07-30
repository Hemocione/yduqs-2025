<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Qual é a sua instituição?</h1>

      <p>
        Escolha a sua marca para ver os eventos de coleta agendados e fazer sua
        inscrição. Assim garantimos o seu horário e evitamos fila no dia.
      </p>
    </div>

    <div class="campaign-actions">
      <CardButton
        v-for="marca in marcas"
        :key="marca.search"
        :label="marca.label"
        @click="goToEvents(marca.search)"
      />
    </div>

    <div class="campaign-content">
      <p class="campaign-note">
        Não achou a sua unidade na lista? Pode ser que a coleta dela ainda não
        tenha data — fale com a coordenação. Enquanto isso, você pode
        <NuxtLink to="/banco">doar num banco de sangue parceiro</NuxtLink>.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();

const marcas = [
  { label: "Estácio", search: "estacio" },
  { label: "Wyden", search: "wyden" },
  { label: "IDOMED", search: "idomed" },
  { label: "Ibmec", search: "ibmec" },
];

function goToEvents(search: string) {
  const url = new URL("/", config.public.subscriptionBase as string);
  url.searchParams.set("search", search);
  window.location.href = url.toString();
}

useHead({ title: "Escolha sua instituição — Campanha YDUQS" });
</script>
