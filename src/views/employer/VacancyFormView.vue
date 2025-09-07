<template>
  <form
    @submit.prevent="onSave"
    class="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto hover:shadow-xl transition-shadow duration-300"
  >
    <h2 class="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-6">
      {{ isEdit ? 'Редактирование вакансии' : 'Создать новую вакансию' }}
    </h2>

    <!-- Название -->
    <div class="mb-5">
      <label class="block text-sm font-medium text-gray-700 mb-2">Название</label>
      <input
        v-model="form.title"
        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="Frontend Developer (Vue)"
        required
      />
    </div>

    <!-- Описание -->
    <div class="mb-5">
      <label class="block text-sm font-medium text-gray-700 mb-2">Описание</label>
      <textarea
        v-model="form.description"
        rows="4"
        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="Разработка UI, интеграции, поддержка..."
        required
      />
    </div>

    <!-- Требования -->
    <div class="mb-5">
      <label class="block text-sm font-medium text-gray-700 mb-2">Требования (по одному в строке)</label>
      <textarea
        v-model="requirementsText"
        rows="5"
        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition font-mono text-sm"
        placeholder="Vue\nTypeScript\nTailwind\nPinia"
      />
    </div>

    <!-- Опции -->
    <div class="flex items-center gap-6 mb-8">
      <label class="flex items-center gap-2">
        <input type="checkbox" v-model="form.active" class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
        <span class="text-sm text-gray-700">Опубликовать</span>
      </label>
      <button
        type="button"
        @click="parseFromFile"
        class="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 transition font-medium text-sm"
      >
      
        Загрузить из файла
      </button>
      <input ref="file" type="file" accept=".txt" @change="onFile" class="hidden" />
    </div>

    <!-- Кнопки -->
    <div class="flex justify-end gap-3">
      <button
        type="button"
        @click="$router.back()"
        class="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium"
      >
        Отмена
      </button>
      <button
        type="submit"
        class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
      >
        Сохранить
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVacancyStore } from '@/stores/vacancies'


const route = useRoute()
const router = useRouter()
const store = useVacancyStore()
const isEdit = computed(() => Boolean(route.params.id))

const form = reactive({
  title: '',
  description: '',
  requirements: [] as string[],
  active: true,
})

const requirementsText = ref('')
const file = ref<HTMLInputElement | null>(null)

// Загрузка из файла
function parseFromFile() {
  file.value?.click()
}

function onFile(e: Event) {
  const input = e.target as HTMLInputElement
  if (!input.files?.[0]) return
  const reader = new FileReader()
  reader.onload = () => {
    requirementsText.value = String(reader.result || '')
  }
  reader.readAsText(input.files[0])
}

// Сохранение
async function onSave() {
  form.requirements = requirementsText.value
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean)

  if (isEdit.value) {
    await store.update(String(route.params.id), form)
  } else {
    const v = await store.create(form)
    router.replace(`/employer/vacancies/${v.id}`)
  }
  router.push('/employer/vacancies')
}
</script>