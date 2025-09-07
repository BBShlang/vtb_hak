import { defineStore } from 'pinia'

type Role = 'candidate' | 'employer' | null

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    role: (localStorage.getItem('role') as Role) || null,
    email: ''
  }),
  actions: {
    login(token: string, role: Role) {
      this.token = token
      this.role = role
      localStorage.setItem('token', token)
      if (role) localStorage.setItem('role', role)
    },
    logout() {
      this.token = ''
      this.role = null
      localStorage.removeItem('token')
      localStorage.removeItem('role')
    }
  }
})
