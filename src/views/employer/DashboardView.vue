<template>
  <div class="space-y-6">
    <!-- Статистика -->
    <div class="grid md:grid-cols-3 gap-6">
      <div
        v-for="(stat, i) in stats"
        :key="i"
        class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
      >
        <div class="text-sm text-gray-600 font-medium">{{ stat.label }}</div>
        <div class="text-3xl font-bold mt-1 text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
          {{ stat.value }}
        </div>
      </div>
    </div>

    <!-- График: Распределение кандидатов -->
    <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
      <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
        Статус кандидатов
      </h3>
      <apexchart
        type="donut"
        :options="chartOptions"
        :series="[44, 33, 23]"
        class="apexcharts-rounded"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import VueApexCharts from 'vue3-apexcharts'

const apexchart = VueApexCharts

const stats = [
  { label: 'Активные вакансии', value: '12' },
  { label: 'Новые кандидаты', value: '8' },
  { label: 'Интервью сегодня', value: '3' },
]

const chartOptions = {
  labels: ['Подходит', 'Пограничные', 'Не подходит'],
  legend: { position: 'bottom', fontFamily: 'Inter, sans-serif', fontSize: '13px' },
  colors: ['green', 'yellow', 'red'],
  dataLabels: { enabled: true, style: { fontSize: '12px' } },
}
</script>

<style scoped>
.apexcharts-rounded > svg {
  border-radius: 12px;
}
</style>