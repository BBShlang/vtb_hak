<template>
  <div class="space-y-6">
    <!-- Поиск -->
    <div class="flex items-center gap-3 max-w-md">
      <div class="relative flex-1">
        <input
          v-model="q"
          placeholder="Поиск вакансий..."
          class="w-full px-4 py-3 pl-10 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
        </span>
      </div>
      <button
        v-if="q"
        @click="q = ''"
        class="p-3 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition flex items-center justify-center"
        aria-label="Очистить поиск"
      >
      </button>
    </div>

    <!-- Список вакансий -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="v in filtered"
        :key="v.id"
        class="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
      >
        <div class="p-5">
          <div class="font-bold text-gray-800 text-lg">{{ v.title }}</div>
          <p class="text-sm text-gray-600 line-clamp-3 mt-2 leading-relaxed">
            {{ v.description }}
          </p>

          <div class="mt-5 flex gap-3">
            <router-link
              :to="`/candidate/interview/${v.id}`"
              class="flex-1 py-2.5 text-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
            >

              <span>Начать</span>
            </router-link>
            <button
              class="px-3 py-2.5 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50 transition flex items-center gap-2"
            >
              <span class="text-xs font-medium">Отклик</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const q = ref('')
const vacancies = ref([
  { id: '1', title: 'Frontend Dev (Vue)', description: 'UI, интеграции, тесты' },
  { id: '2', title: 'Data Analyst', description: 'ETL, BI, SQL' },
  { id: '3', title: 'DevOps', description: 'K8s, CI/CD' },
])

const filtered = computed(() => {
  return vacancies.value.filter(v =>
    v.title.toLowerCase().includes(q.value.toLowerCase())
  )
})
</script>