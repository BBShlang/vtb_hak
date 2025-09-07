<template>
  <div class="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50">
    <main class="flex-1 flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md space-y-8 text-center">
        <!-- Заголовок с градиентом -->
        <div>
          <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
            Добро пожаловать
          </h1>
          <p class="text-gray-600 text-lg">
            Выберите, что вы хотите сделать
          </p>
        </div>

        <div class="space-y-4">
          <router-link
            to="/login"
            class="block w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-center"
          >
            Войти
          </router-link>

          <!-- Кнопка "Зарегистрироваться" — как вторичная кнопка -->
          <router-link
            to="/register"
            class="block w-full px-6 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 hover:shadow-md transition-all duration-200 text-center"
          >
            Зарегистрироваться
          </router-link>
        </div>
      </div>
    </main>

    <!-- Нижний бар (опционально) -->
    <footer class="py-6 text-center text-sm text-gray-500">
      M2Syndicate/crew &copy; {{ new Date().getFullYear() }}
    </footer>
  </div>
</template>

<script setup lang="ts">
// Логика не требуется
</script>

<style scoped>
/* Плавные переходы */
button, a {
  transition: all 0.2s ease;
}
</style>