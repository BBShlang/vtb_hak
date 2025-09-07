<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50">
    <form
      @submit.prevent="handleRegister"
      class="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 space-y-6"
    >
      <!-- Заголовок -->
      <div class="text-center">
        <h2 class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Регистрация
        </h2>
        <p class="text-gray-500 text-sm mt-2">Создайте аккаунт за пару секунд</p>
      </div>

      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="example@email.com"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          required
        />
      </div>

      <!-- Пароль -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Пароль</label>
        <input
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          required
        />
      </div>

      <!-- Выбор роли -->
      <div>
        <p class="font-semibold text-gray-800 mb-3">Кто вы?</p>
        <div class="grid grid-cols-2 gap-4">
          <!-- Кандидат -->
          <div
            :class="[
              'p-5 rounded-xl border-2 text-center cursor-pointer transition-all duration-200',
              form.role === 'candidate'
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50'
            ]"
            @click="form.role = 'candidate'"
          >
            <div class="text-2xl mb-2">👤</div>
            <p class="font-medium text-gray-800">Кандидат</p>
          </div>

          <!-- Работодатель -->
          <div
            :class="[
              'p-5 rounded-xl border-2 text-center cursor-pointer transition-all duration-200',
              form.role === 'employer'
                ? 'border-indigo-500 bg-indigo-50 shadow-md'
                : 'border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50'
            ]"
            @click="form.role = 'employer'"
          >
            <div class="text-2xl mb-2">🏢</div>
            <p class="font-medium text-gray-800">HR / Работодатель</p>
          </div>
        </div>
      </div>

      <!-- Кнопка регистрации -->
      <button
        type="submit"
        class="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
      >
        Зарегистрироваться
      </button>

      <!-- Ссылка на вход -->
      <div class="text-center text-sm text-gray-600 mt-4">
        Уже есть аккаунт?
        <router-link to="/login" class="text-blue-600 hover:underline font-medium">
          Войти
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const form = ref({
  email: "",
  password: "",
  role: "candidate" as const, // указываем тип, чтобы TS знал, что это 'candidate' | 'employer'
})

function handleRegister() {
  // 👉 Здесь будет запрос к API (заглушка)
  localStorage.setItem("role", form.value.role)

  if (form.value.role === "employer") {
    router.push("/employer/dashboard")
  } else {
    router.push("/candidate/vacancies")
  }
}
</script>