<template>
  <div class="campaign-page">
    <div class="campaign-content">
      <h1>Como você vai participar?</h1>

      <p>
        Sua decisão já é um golaço. Só falta um detalhe pra gente te orientar nos
        próximos passos:
      </p>

      <ol>
        <li>
          <strong>Na sua faculdade</strong> — o banco de sangue vai até a sua
          unidade numa data marcada. 🏫
        </li>
        <li>
          <strong>Num banco de sangue</strong> — você vai até um hemocentro
          parceiro, no dia que preferir. 🏥
        </li>
      </ol>
    </div>

    <div class="campaign-actions">
      <CardButton
        label="Vou participar na faculdade"
        @click="goTo('/faculdade')"
      />
      <CardButton label="Vou num banco de sangue" @click="goTo('/banco')" />
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

function goTo(path: string) {
  router.push(path);
}

useHead({ title: "Como participar — Campanha YDUQS" });
</script>
