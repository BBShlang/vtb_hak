<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50">
    <form
      class="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 space-y-6"
      @submit.prevent="onLogin"
    >
      <!-- Заголовок -->
      <div class="text-center">
        <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Вход в аккаунт
        </h1>
        <p class="text-gray-500 text-sm mt-2">Введите данные для входа</p>
      </div>

      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input
          v-model="email"
          type="email"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="example@email.com"
          required
        />
      </div>

      <!-- Пароль -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Пароль</label>
        <input
          v-model="password"
          type="password"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="••••••••"
          required
        />
      </div>

      <!-- Выбор роли -->
      <div>
        <p class="font-semibold text-gray-800 mb-3">Выберите роль</p>
        <div class="grid grid-cols-2 gap-4">
          <!-- Кандидат -->
          <div
            :class="[
              'p-5 rounded-xl border-2 text-center cursor-pointer transition-all duration-200',
              role === 'candidate'
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-blue-200 hover:border-blue-300 hover:bg-gray-50'
            ]"
            @click="role = 'candidate'"
          >
            <div class="text-2xl mb-2">👤</div>
            <p class="font-medium text-gray-800">Кандидат</p>
          </div>

          <!-- Работодатель -->
          <div
            :class="[
              'p-5 rounded-xl border-2 text-center cursor-pointer transition-all duration-200',
              role === 'employer'
                ? 'border-indigo-500 bg-indigo-50 shadow-md'
                : 'border-indigo-200 hover:border-indigo-300 hover:bg-gray-50'
            ]"
            @click="role = 'employer'"
          >
            <div class="text-2xl mb-2">🏢</div>
            <p class="font-medium text-gray-800">HR / Работодатель</p>
          </div>
        </div>
      </div>

      <!-- Кнопка входа -->
      <button
        type="submit"
        class="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
      >
        Войти
      </button>

      <!-- Ссылка на регистрацию -->
      <div class="text-center text-sm text-gray-600 mt-4">
        Нет аккаунта?
        <router-link to="/register" class="text-blue-600 hover:underline font-medium">
          Зарегистрироваться
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const email = ref('')
const password = ref('')
const role = ref<'candidate' | 'employer'>('candidate')

const auth = useAuthStore()
const router = useRouter()

function onLogin() {
  // 👉 Здесь будет запрос к API (заглушка)
  const user = { email: email.value, role: role.value }

  auth.login('demo-token', user.role)
  localStorage.setItem('role', user.role)

  if (user.role === 'employer') {
    router.push('/employer/dashboard')
  } else {
    router.push('/candidate/vacancies')
  }
}
</script>