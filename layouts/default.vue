<template>
  <div class="default-layout">
    <div class="eligibility-page">
      <header class="header">
        <div class="logo-and-badge">
          <NuxtImg
            src="/images/logo-horizontal.svg"
            alt="Logo Hemocione"
            class="logo"
          />

          <span class="logo-plus">+</span>

          <img
            src="/images/logoYduqs.webp"
            alt="Logo Yduqs"
            class="logo-marca"
          />
        </div>
      </header>

      <main>
        <NuxtPage />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// Este layout NAO pode depender de rota: a estrutura do site e plana e a marca
// nao existe mais como parametro de rota.
//
// A versao anterior lia `route.params.marca` e, quando nao achava — ou seja,
// SEMPRE, depois do achatamento — fazia `router.replace("/estacio" + resto)`.
// Combinado com o redirect 301 de /estacio para /, isso engolia toda navegacao:
// clicar em qualquer botao levava para /estacio, que voltava para /, e os botoes
// pareciam inertes.
//
// O titulo de cada pagina vem do useHead da propria pagina.
</script>

<style scoped>
.default-layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: #f0f2f5;
  padding: 0;
  margin: 0;
}

/* Para telas pequenas, permite que o header faça scroll */
@media (max-height: 700px) {
  .default-layout {
    height: 100dvh;
    overflow: hidden;
  }
  
  .eligibility-page {
    height: 100%;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .header {
    position: static;
    flex-shrink: 0;
  }
}

.header {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background-color: var(--hemo-color-black-5);
  color: black;
}

.logo-and-badge {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  height: 40px;
  object-fit: contain;
}

.logo-marca {
  height: 40px;
  object-fit: contain;
}

.logo-plus {
  color: black;
  font-size: 24px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
