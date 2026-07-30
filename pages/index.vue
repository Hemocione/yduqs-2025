<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Bora salvar vidas com a gente?</h1>

      <p>
        Pelo <strong>4º ano seguido</strong>, a campanha de doação de sangue do
        grupo YDUQS está de pé — e a sua participação é o que faz ela funcionar.
      </p>

      <p>
        No Brasil, apenas <strong>1,6%</strong> da população doa sangue por ano.
        Para os estoques ficarem seguros, precisaríamos de
        <strong>3%</strong>. Essa conta não fecha sem você.
      </p>

      <p><strong>Ao entrar nessa, você:</strong></p>
      <ul>
        <li>
          💉 Ajuda a alcançar a meta de
          <strong>5.000 bolsas de sangue</strong>, que podem salvar até
          <strong>20.000 vidas</strong>.
        </li>
        <li>
          🎓 Pode ganhar até <strong>20 horas complementares</strong> — confira
          as regras da sua instituição.
        </li>
        <li>❤️ Entra num movimento de solidariedade em todo o país.</li>
      </ul>

      <div class="campaign-callout">
        <strong>Importante:</strong> mesmo que você descubra que não pode doar
        agora, sua participação continua contando para a sua unidade. O que vale
        é entrar na campanha.
      </div>

      <p><strong>Agora, me conta! Qual vai ser a sua?</strong></p>
    </div>

    <div class="campaign-actions">
      <CardButton label="Quero participar" @click="goTo('/quero-participar')" />
      <CardButton
        label="Já participei ou estou participando agora"
        icon="/images/check.svg"
        @click="goTo('/ja-participei')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

function goTo(path: string) {
  router.push(path);
}

useHead({ title: "Campanha de doação de sangue YDUQS — Hemocione" });
</script>
