import { defineStore } from 'pinia'
import api from '@/services/api'

export interface Candidate {
  id: string
  name: string
  email: string
  status: 'new' | 'in_review' | 'invited' | 'rejected'
  vacancyId?: string
  match?: number
}

export const useCandidateStore = defineStore('candidates', {
  state: () => ({
    items: [] as Candidate[],
    loading: false,
    filters: { vacancyId: '', status: '' as Candidate['status'] | '' }
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const { data } = await api.get('/api/employer/candidates')
        this.items = data
      } finally {
        this.loading = false
      }
    },
    setFilter(key: 'vacancyId' | 'status', val: string) {
      // @ts-ignore
      this.filters[key] = val
    }
  },
  getters: {
    filtered: (state) => {
      return state.items.filter(c => {
        const byVac = state.filters.vacancyId ? c.vacancyId === state.filters.vacancyId : true
        const bySt = state.filters.status ? c.status === state.filters.status : true
        return byVac && bySt
      })
    }
  }
})
