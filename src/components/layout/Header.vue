<template>
  <header class="bg-white border-b border-gray-200 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <!-- Логотип -->
      <router-link to="/" class="font-bold text-xl text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
        AI-HR
      </router-link>

      <!-- Навигация -->
      <nav class="flex items-center gap-6">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200 hover:underline"
        >
          {{ item.label }}
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const navItems = [
  { label: 'Вакансии', to: '/candidate/vacancies' },
  { label: 'Отклики', to: '/candidate/applications' },
  { label: 'Профиль', to: '/candidate/profile' },
]
</script>