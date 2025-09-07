import { defineStore } from 'pinia'
import { connectInterviewWS } from '@/services/ws'

export interface QA {
  role: 'ai' | 'candidate'
  text: string
  ts: number
}

export const useInterviewStore = defineStore('interview', {
  state: () => ({
    sessionId: '' as string,
    ws: null as WebSocket | null,
    recording: false,
    durationSec: 0,
    log: [] as QA[],
    transcript: '' as string,
    fakeMode: false // 🔹 режим без бэка
  }),

  actions: {
    /**
     * Запуск собеседования
     */
    start(sessionId: string, fake = false) {
      this.sessionId = sessionId
      this.recording = true
      this.durationSec = 0
      this.log = []
      this.transcript = ''
      this.fakeMode = fake

      if (!fake) {
        this.ws = connectInterviewWS(sessionId)
        this.ws.onmessage = (evt) => {
          let msg: any
          try {
            msg = JSON.parse(evt.data)
          } catch {
            return
          }
          if (msg.type === 'transcript') {
            this.transcript = msg.text
          }
          if (msg.type === 'qa') {
            this.log.push(msg.payload as QA)
          }
        }
        this.ws.onclose = () => {
          this.ws = null
          this.recording = false
        }
      }
    },

    /**
     * Завершение собеседования
     */
    stop() {
      this.recording = false
      if (this.ws) {
        this.ws.close()
        this.ws = null
      }
    },

    /**
     * Тикер времени
     */
    tick() {
      if (this.recording) this.durationSec++
    },

    /**
     * Добавление реплики в лог
     */
    addQA(entry: QA) {
      this.log.push(entry)
      return this.log.length - 1 // возвращаем индекс
    },

    /**
     * Обновление реплики (для typing-анимации)
     */
    updateQA(index: number, newText: string) {
      if (this.log[index]) {
        this.log[index].text = newText
      }
    }
  }
})
