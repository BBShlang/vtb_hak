<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <!-- Фон -->
    <div
      class="absolute inset-0 bg-black/50 backdrop-blur-sm"
      @click="$emit('close')"
    />

    <!-- Модальное окно -->
    <div
      class="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in"
    >
      <!-- Заголовок -->
      <div class="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
        <header class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
            {{ title }}
          </h3>
          <button
            class="w-8 h-8 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition"
            @click="$emit('close')"
          >
            ×
          </button>
        </header>
      </div>

      <!-- Контент -->
      <div class="p-6">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
  title?: string
}>()

defineEmits<{
  (e: 'close'): void
}>()
</script>

<style scoped>
.animate-fade-in {
  animation: fadeUp 0.3s ease-out;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
<style scoped>

</style>