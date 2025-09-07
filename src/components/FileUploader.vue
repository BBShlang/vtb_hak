<template>
  <div
    class="border-2 border-dashed rounded-xl p-6 text-center bg-white transition-all duration-200"
    :class="dragOver ? 'border-burple-400 bg-blue-50 scale-102' : 'border-gray-300 hover:border-blue-300'"
    @dragover.prevent="dragOver = true"
    @dragleave.prevent="dragOver = false"
    @drop.prevent="onDrop"
  >
    <!-- Скрытый input для выбора файла -->
    <input
      ref="fileInput"
      type="file"
      class="hidden"
      accept=".pdf,.doc,.docx"
      @change="onChange"
    />

    <p class="text-sm text-gray-600 mb-3">
      Перетащите файл резюме (PDF/DOCX) или нажмите для выбора
    </p>
    <button
      type="button"
      class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 font-medium hover:from-blue-200 hover:to-indigo-200 transition-all"
      @click="triggerFileInput"
    >
      📎 Выбрать файл
    </button>

    <!-- Список загруженных файлов -->
    <ul v-if="files.length" class="mt-4 text-left text-sm space-y-1">
      <li
        v-for="f in files"
        :key="f.name"
        class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 text-gray-700 text-xs"
      >
        📄
        <span class="truncate">{{ f.name }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Привязка к DOM-элементу input
const fileInput = ref<HTMLInputElement | null>(null)

// Состояние
const files = ref<File[]>([])
const dragOver = ref(false)

// Открыть диалог выбора файла
const triggerFileInput = () => {
  fileInput.value?.click()
}

// Обработка выбора файла
const onChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (input.files) {
    files.value = Array.from(input.files)
    dragOver.value = false
  }
}

// Обработка drag & drop
const onDrop = (e: DragEvent) => {
  if (e.dataTransfer?.files) {
    files.value = Array.from(e.dataTransfer.files)
    dragOver.value = false
  }
}
</script>