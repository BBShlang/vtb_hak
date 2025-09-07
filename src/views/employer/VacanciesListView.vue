<template>
  <div class="space-y-6">
    <!-- Заголовок и кнопка -->
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
        Вакансии
      </h2>
      <router-link
        to="/employer/vacancies/new"
        class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
      >
    
        Новая вакансия
      </router-link>
    </div>

    <!-- Таблица -->
    <Table>
      <template #head>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
          Название
        </th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
          Статус
        </th>
        <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-700">
          Действия
        </th>
      </template>

      <tr
        v-for="v in vacancies"
        :key="v.id"
        class="hover:bg-gray-50 transition-colors duration-150"
      >
        <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ v.title }}</td>
        <td class="px-4 py-3 text-sm">
          <span
            :class="[
              'inline-flex px-2.5 py-1 rounded-full text-xs font-medium',
              v.active
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-700'
            ]"
          >
            {{ v.active ? 'Активна' : 'Черновик' }}
          </span>
        </td>
        <td class="px-4 py-3 text-right">
          <router-link
            :to="`/employer/vacancies/${v.id}`"
            class="text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline transition"
          >
            Редактировать
          </router-link>
        </td>
      </tr>
    </Table>
  </div>
</template>

<script setup lang="ts">
import Table from '@/components/ui/Table.vue'
import { useVacancyStore } from '@/stores/vacancies'
import { onMounted } from 'vue'


const store = useVacancyStore()
onMounted(() => store.fetchAll())
const vacancies = store.items
</script>