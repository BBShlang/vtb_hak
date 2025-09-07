<template>
  <div class="space-y-6">
    <!-- Заголовок -->
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
      <h2 class="text-xl font-bold text-gray-800">Иван Иванов — Frontend Developer</h2>
      <div class="mt-2 text-sm text-gray-600">
        Общий процент соответствия:
        <span class="font-bold text-blue-600">78%</span>
      </div>
    </div>

    <!-- Оценки и рекомендация -->
    <div class="grid md:grid-cols-2 gap-6">
      <!-- Оценка по категориям -->
      <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
        <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
          Оценка по категориям
        </h3>
        <apexchart
          type="radar"
          height="320"
          :options="radarOptions"
          :series="radarSeries"
          class="apexcharts-rounded"
        />
      </div>

      <!-- Рекомендация -->
      <div class="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200 flex flex-col justify-center">
        <h3 class="text-lg font-bold text-green-800 mb-3">Рекомендация</h3>
        <div class="text-green-700 font-medium text-sm bg-white/70 px-4 py-3 rounded-xl">
          ✅ Пригласить на следующий этап
        </div>
      </div>
    </div>

    <!-- Транскрипция -->
    <div class="bg-white p-6 rounded-2xl shadow-lg">
      <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
        Транскрипция
      </h3>
      <div class="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl h-60 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed">
        AI: Расскажите о себе...<br>
        Кандидат: Я работаю с Vue 3, Tailwind, Pinia и активно использую Composition API. За последние два года реализовал более 10 сложных форм с валидацией и динамическими полями.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import VueApexCharts from 'vue3-apexcharts'
import ApexChart from 'vue3-apexcharts'
import { useRoute } from 'vue-router'

const route = useRoute()
const candidateId = route.params.id as string
const apexchart = VueApexCharts

const radarOptions = {
  labels: ['JS', 'Vue', 'Soft Skills', 'Архитектура', 'Тестирование'],
  yaxis: { show: false, max: 100 },
  colors: ['#a855f7'],
  fill: { opacity: 0.3 },
  stroke: { width: 2 },
  markers: { size: 4 },
  tooltip: { theme: 'light' },
}

const radarSeries = [{ name: 'Кандидат', data: [80, 85, 70, 65, 75] }]
</script>