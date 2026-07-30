<template>
  <button class="card-button" type="button" @click="$emit('click')">
    <div class="card-content">
      <div class="icon-circle">
        <NuxtImg :src="icon" alt="" aria-hidden="true" class="drop-icon" />
      </div>
      <span class="card-text">{{ label }}</span>
      <svg
        v-if="showArrow"
        class="arrow-icon"
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M9 6L15 12L9 18"
          stroke="#3C4043"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{ label: string; icon?: string; showArrow?: boolean }>(),
  { icon: "/images/drop.svg", showArrow: true },
);

defineEmits<{ click: [] }>();
</script>

<style scoped>
.card-button {
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 16px 24px;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 420px;
  cursor: pointer;
  transition: box-shadow 0.2s ease-in-out;
  margin: 0 auto;
  min-height: 56px;
}

.card-button:hover {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.card-content {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 16px;
}

.icon-circle {
  background-color: #f6f6f6;
  border-radius: 50%;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.drop-icon {
  width: 24px;
  height: 24px;
}

.card-text {
  font-size: 1.125rem;
  font-weight: 550;
  color: #3c4043;
  flex: 1;
  text-align: left;
  line-height: 1.4;
}

.arrow-icon {
  min-width: 24px;
  height: 24px;
}
</style>
