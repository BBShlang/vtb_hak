<template>
  <div class="space-y-6">
    <!-- Фильтры -->
    <div class="flex items-center gap-4 max-w-2xl">
      <div class="relative flex-1">
        <select
          v-model="store.filters.status"
          class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white pr-10"
        >
          <option value="">Все статусы</option>
          <option value="new">Новые</option>
          <option value="in_review">В обработке</option>
          <option value="invited">Приглашены</option>
          <option value="rejected">Отказ</option>
        </select>
        <span class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
        </span>
      </div>
      <button
        @click="store.fetchAll()"
        class="px-5 py-3 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-all font-medium flex items-center gap-1"
      >

        Обновить
      </button>
    </div>

    <!-- Таблица -->
    <Table>
      <template #head>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
          Имя
        </th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
          Email
        </th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
          % матч
        </th>
        <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-700">
          Действия
        </th>
      </template>

      <tr
        v-for="c in store.filtered"
        :key="c.id"
        class="hover:bg-gray-50 transition-colors duration-150"
      >
        <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ c.name }}</td>
        <td class="px-4 py-3 text-sm text-gray-600">{{ c.email }}</td>
        <td class="px-4 py-3 text-sm">
          <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {{ c.match ?? '-' }}%
          </span>
        </td>
        <td class="px-4 py-3 text-right">
          <router-link
            :to="`/employer/candidates/${c.id}`"
            class="text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline"
          >
            Открыть
          </router-link>
        </td>
      </tr>
    </Table>
  </div>
</template>

<script setup lang="ts">
import Table from '@/components/ui/Table.vue'
import { useCandidateStore } from '@/stores/candidates'
import { onMounted } from 'vue'
import { Icon } from '@iconify/vue'

const store = useCandidateStore()
onMounted(() => store.fetchAll())
</script>