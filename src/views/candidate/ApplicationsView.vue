<template>
  <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
    <!-- Заголовок -->
    <h2 class="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-5">
      Мои отклики
    </h2>

    <!-- Таблица -->
    <Table>
      <template #head>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-700 tracking-wider">
          Вакансия
        </th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-700 tracking-wider">
          Статус
        </th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-700 tracking-wider">
          Дата
        </th>
      </template>

      <tr v-for="(a, i) in rows" :key="i" class="hover:bg-gray-50 transition-colors duration-150">
        <td class="px-4 py-3 text-sm font-medium text-gray-800">Frontend Dev</td>
        <td class="px-4 py-3 text-sm">
          <span class="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            На рассмотрении
          </span>
        </td>
        <td class="px-4 py-3 text-sm text-gray-600">2025-09-01</td>
      </tr>
    </Table>
  </div>
</template>

<script setup lang="ts">
import Table from '@/components/ui/Table.vue'
const rows = [1, 2, 3]
</script>