<template>
  <div class="grid md:grid-cols-2 gap-6">
    <!-- Распределение матчей -->
    <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
      <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
        Распределение матчей
      </h3>
      <apexchart
        type="bar"
        :options="barOptions"
        :series="barSeries"
        class="apexcharts-rounded"
      />
    </div>

    <!-- Динамика откликов -->
    <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
      <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
        Динамика откликов
      </h3>
      <apexchart
        type="line"
        :options="lineOptions"
        :series="lineSeries"
        class="apexcharts-rounded"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import VueApexCharts from 'vue3-apexcharts'

const apexchart = VueApexCharts

const barOptions = {
  xaxis: {
    categories: ['0-25%', '25-50%', '50-75%', '75-100%'],
    labels: { style: { fontSize: '12px' } },
  },
  plotOptions: {
    bar: { borderRadius: 8, distributed: true, colors: { ranges: [{ from: 0, to: 100, color: '#8b5cf6' }] } },
  },
  colors: ['#a78bfa'],
  legend: { show: false },
  tooltip: { theme: 'light' },
}

const barSeries = [{ data: [4, 9, 12, 6] }]

const lineOptions = {
  xaxis: {
    categories: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    labels: { style: { fontSize: '12px' } },
  },
  stroke: { curve: 'smooth', width: 3 },
  colors: ['#ec4899'],
  markers: { size: 5, strokeColor: '#fff', strokeWidth: 2, background: '#ec4899' },
  fill: { type: 'gradient', gradient: { shade: 'light', opacityFrom: 0.4, opacityTo: 0.1 } },
  tooltip: { theme: 'light' },
}

const lineSeries = [{ name: 'Отклики', data: [2, 4, 5, 3, 6, 7, 4] }]
</script>

<style scoped>
.apexcharts-rounded > svg {
  border-radius: 12px;
}
</style>