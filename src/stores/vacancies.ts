import { defineStore } from 'pinia'
import api from '@/services/api'

export interface Vacancy {
  id: string
  title: string
  description: string
  requirements: string[]
  active: boolean
}

export const useVacancyStore = defineStore('vacancies', {
  state: () => ({
    items: [] as Vacancy[],
    loading: false
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const { data } = await api.get('/api/employer/vacancies')
        this.items = data
      } finally {
        this.loading = false
      }
    },
    async create(payload: Omit<Vacancy, 'id'>) {
      const { data } = await api.post('/api/employer/vacancies', payload)
      this.items.push(data)
      return data
    },
    async update(id: string, payload: Partial<Vacancy>) {
      const { data } = await api.put(`/api/employer/vacancies/${id}`, payload)
      const i = this.items.findIndex(v => v.id === id)
      if (i !== -1) this.items[i] = data
      return data
    },
    async remove(id: string) {
      await api.delete(`/api/employer/vacancies/${id}`)
      this.items = this.items.filter(v => v.id !== id)
    }
  }
})
