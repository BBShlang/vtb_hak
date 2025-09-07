<template>
  <div class="min-h-screen flex bg-gray-50">
    <Sidebar v-if="isEmployerRoute" />
    <div class="flex-1 flex flex-col">
      <Header v-if="!route.meta.hideHeader"  />
      <main class="p-4 max-w-7xl w-full mx-auto">
        <router-view />
      </main>
      <Footer v-if="!route.meta.hideFooter" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/layout/Header.vue'
import Sidebar from './components/layout/Sidebar.vue'
import Footer from './components/layout/Footer.vue'

const route = useRoute()
const isEmployerRoute = computed(() => route.path.startsWith('/employer'))
</script>
