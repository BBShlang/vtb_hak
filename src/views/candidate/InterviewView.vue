<template>
  <div class="space-y-6">
    <!-- Панель записи -->
    <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <!-- Визуализация и статус -->
        <div class="flex items-center gap-5 flex-1">
          <div class="w-40 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center border border-gray-200 overflow-hidden">
            <canvas ref="canvas" width="240" height="64" class="rounded-lg" />
          </div>

          <!-- Статус -->
          <div class="text-sm space-y-1">
            <div>
              <span class="font-medium text-gray-700">Статус:</span>
              <span
                class="ml-2 px-2.5 py-0.5 rounded-full text-xs font-medium"
                :class="recording ? 'bg-green-100 text-green-700 animate-pulse' : 'bg-gray-100 text-gray-600'"
              >
                {{ recording ? 'Идёт запись' : 'Остановлено' }}
              </span>
            </div>
            <div class="text-gray-600">
              Таймер: <span class="font-semibold">{{ durationSec }} сек</span>
            </div>
          </div>
        </div>

        <!-- Кнопки управления -->
        <div class="flex gap-3">
          <button
            v-if="!recording"
            @click="start"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all"
          >
            Начать
          </button>
          <button
            v-else
            @click="pause"
            class="px-5 py-2.5 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 hover:shadow-md transition-all"
          >
            Пауза
          </button>
          <button
            @click="finish"
            class="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-all"
          >
            Завершить
          </button>
        </div>
      </div>
    </div>

    <!-- Прогресс -->
    <div v-if="progressMax > 0" class="bg-gray-100 rounded-full h-2 overflow-hidden">
      <div
        class="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 transition-all duration-500"
        :style="{ width: `${(progress / progressMax) * 100}%` }"
      />
    </div>

    <!-- Диалог и транскрипция -->
    <div class="grid md:grid-cols-3 gap-6">
      <!-- Диалог -->
      <div class="md:col-span-2 bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
          Диалог с AI
        </h3>
        <div class="max-h-96 overflow-auto space-y-3 pr-2">
          <div
            v-for="(q, i) in log"
            :key="i"
            :class="[
              'p-3 rounded-xl text-sm transition-all duration-300',
              q.role === 'ai'
                ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-800 border border-blue-200'
                : 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 border border-gray-200'
            ]"
          >
            <span class="font-semibold">{{ q.role === 'ai' ? 'AI' : 'Вы' }}:</span>
            <span class="ml-1">{{ q.text }}</span>
          </div>
        </div>

        <!-- Поле для ответа -->
        <div class="flex gap-3 pt-4">
          <input
            v-model="userInput"
            @keyup.enter="submitAnswer"
            placeholder="Введите ваш ответ..."
            class="flex-1 px-4 py-2 border rounded-xl focus:ring focus:ring-blue-300 outline-none"
          />
          <button
            @click="submitAnswer"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
          >
            Ответить
          </button>
        </div>
      </div>

      <!-- Транскрипция -->
      <div class="bg-white p-6 rounded-2xl shadow-lg">
        <h3 class="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text mb-4">
          Транскрипция
        </h3>
        <div class="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl h-96 overflow-auto whitespace-pre-wrap">
          {{ transcript || 'Ожидание речи...' }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useInterviewStore } from '@/stores/interview'
import { WaveformVisualizer } from '@/components/audio/WaveformVisualizer'

const route = useRoute()
const store = useInterviewStore()
const recording = ref(false)
const durationSec = ref(0)
const log = store.log
const transcript = store.transcript
let timer: number | null = null
const canvas = ref<HTMLCanvasElement | null>(null)
const visualizer = new WaveformVisualizer()
let stream: MediaStream | null = null

// Прогресс
const progress = ref(0)
const progressMax = 5

// Фейковые вопросы
const fakeQuestions = [
  'Расскажите о себе',
  'Почему вы хотите работать у нас?',
  'Какие ваши сильные и слабые стороны?',
  'Приведите пример сложной ситуации и как вы её решили',
  'Где вы видите себя через 5 лет?'
]

let currentQuestion = 0
let autoNextTimeout: number | null = null

// Поле ввода
const userInput = ref('')

function speak(text: string) {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ru-RU'
  speechSynthesis.speak(utterance)
}

function addAITyping(text: string, callback?: () => void) {
  const chars = text.split('')
  let current = ''
  let i = 0
  const idx = store.addQA({ role: 'ai', text: '', ts: Date.now() })
  const interval = setInterval(() => {
    current += chars[i]
    store.updateQA(idx, current)
    i++
    if (i >= chars.length) {
      clearInterval(interval)
      speak(text)
      if (callback) callback()
    }
  }, 30)
}

function nextQuestion() {
  if (currentQuestion < fakeQuestions.length) {
    addAITyping(fakeQuestions[currentQuestion], () => {
      progress.value = currentQuestion + 1
    })
    currentQuestion++
  }
}

function addUserAnswer(text: string) {
  if (!text.trim()) return
  store.addQA({ role: 'user', text, ts: Date.now() })
  userInput.value = ''
  if (autoNextTimeout) clearTimeout(autoNextTimeout)
  autoNextTimeout = window.setTimeout(() => {
    nextQuestion()
  }, 3000)
}

function submitAnswer() {
  addUserAnswer(userInput.value)
}

async function start() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (canvas.value) await visualizer.start(stream, canvas.value)
    store.start(String(route.params.id))
    recording.value = true
    timer = window.setInterval(() => (durationSec.value += 1), 1000)
    nextQuestion()
  } catch (e) {
    alert('Нет доступа к микрофону')
  }
}

function pause() {
  recording.value = false
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  visualizer.stop()
}

function finish() {
  pause()
  store.stop()
  if (autoNextTimeout) clearTimeout(autoNextTimeout)
}

onBeforeUnmount(() => {
  finish()
  if (stream) {
    stream.getTracks().forEach(t => t.stop())
    stream = null
  }
})
</script>

<style scoped>
/* Плавные переходы */
button, a {
  transition: all 0.2s ease;
}
</style>