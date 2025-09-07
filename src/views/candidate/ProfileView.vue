<template>
  <div class="grid md:grid-cols-2 gap-6">
    <!-- Форма профиля -->
    <form class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 space-y-5">
      <h2 class="text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
        Профиль
      </h2>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Имя</label>
        <input
          v-model="form.name"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="Иван Иванов"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Опыт</label>
        <textarea
          v-model="form.experience"
          rows="3"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="5 лет в веб-разработке, React, Node.js..."
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Навыки</label>
        <input
          v-model="form.skills"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="Vue, Tailwind, Pinia, TypeScript"
        />
      </div>

      <Button type="submit" class="w-full">Сохранить</Button>
    </form>

    <!-- Загрузка резюме -->
    <div class="bg-gradient-to-b from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100">
      <h2 class="text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-5">
        Ваше резюме
      </h2>
      <FileUploader />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import FileUploader from '@/components/FileUploader.vue'
import Button from '@/components/ui/Button.vue'

const form = ref({
  name: '',
  experience: '',
  skills: '',
})
</script>