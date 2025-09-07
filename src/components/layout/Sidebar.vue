<template>
  <aside class="w-64 bg-gradient-to-b from-blue-50 to-white border-r border-gray-200 hidden md:flex flex-col">
    <!-- Заголовок -->
    <div class="p-5 border-b border-gray-200">
      <h2 class="font-bold text-lg text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
        HR Панель
      </h2>
    </div>

    <!-- Навигация -->
    <nav class="flex-1 px-3 py-4 space-y-1">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm"
        active-class="bg-blue-100 text-blue-800 border border-blue-200 font-semibold"
      >
        <div class="flex items-center gap-2">
          <span>{{ item.icon }}</span>
          {{ item.label }}
        </div>
      </router-link>
    </nav>
  </aside>
</template>

<script setup lang="ts">
const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Дашборд', to: '/employer'},
  { label: 'Вакансии', to: '/employer/vacancies'},
  { label: 'Кандидаты', to: '/employer/candidates'},
  { label: 'Аналитика', to: '/employer/analytics'},
]
</script>