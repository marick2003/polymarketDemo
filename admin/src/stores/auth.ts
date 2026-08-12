import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'admin.auth.username'

export const useAuthStore = defineStore('auth', () => {
  const username = ref<string | null>(localStorage.getItem(STORAGE_KEY))

  const isAuthenticated = computed(() => !!username.value)

  function login(name: string) {
    username.value = name
    localStorage.setItem(STORAGE_KEY, name)
  }

  function logout() {
    username.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { username, isAuthenticated, login, logout }
})
