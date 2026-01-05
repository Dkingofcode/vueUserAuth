// src/stores/auth.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

interface User {
  id: string
  email: string
  username: string
  firstName?: string
  lastName?: string
  role: string
  isEmailVerified: boolean
  twoFactorEnabled: boolean
  createdAt: string
}

export const useAuthStore = defineStore('auth', () => {
  // State (ref = reactive state)
  const user = ref<User | null>(null)
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const loading = ref(false)
  const error = ref<string | null>(null)
  const requires2FA = ref(false)
  const tempEmail = ref<string | null>(null)
  const tempPassword = ref<string | null>(null)

  // Getters (computed = derived state)
  const isAuthenticated = computed(() => !!accessToken.value)
  const userEmail = computed(() => user.value?.email)
  const isEmailVerified = computed(() => user.value?.isEmailVerified ?? false)

  // Actions (functions that modify state)
  function setUser(userData: User) {
    user.value = userData
  }

  function setTokens(access: string, refresh: string) {
    accessToken.value = access
    refreshToken.value = refresh
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
  }

  function clearError() {
    error.value = null
  }

  // Async Actions
  async function login(email: string, password: string) {
    loading.value = true
    error.value = null

    try {
      const response = await api.post('/auth/login', { email, password })
      const data = response.data.data

      if (data.requiresTwoFactor) {
        requires2FA.value = true
        tempEmail.value = email
        tempPassword.value = password
      } else {
        setUser(data.user)
        setTokens(data.accessToken, data.refreshToken)
        requires2FA.value = false
        tempEmail.value = null
        tempPassword.value = null
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(userData: {
    email: string
    username: string
    password: string
    firstName?: string
    lastName?: string
  }) {
    loading.value = true
    error.value = null

    try {
      const response = await api.post('/auth/register', userData)
      const data = response.data.data

      setUser(data.user)
      setTokens(data.accessToken, data.refreshToken)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Registration failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function verify2FA(email: string, password: string, token: string) {
    loading.value = true
    error.value = null

    try {
      const response = await api.post('/auth/verify-2fa', {
        email,
        password,
        token,
      })
      const data = response.data.data

      setUser(data.user)
      setTokens(data.accessToken, data.refreshToken)
      requires2FA.value = false
      tempEmail.value = null
      tempPassword.value = null
    } catch (err: any) {
      error.value = err.response?.data?.message || '2FA verification failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      if (refreshToken.value) {
        await api.post('/auth/logout', { refreshToken: refreshToken.value })
      }
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      user.value = null
      accessToken.value = null
      refreshToken.value = null
      requires2FA.value = false
      tempEmail.value = null
      tempPassword.value = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  }

  async function getCurrentUser() {
    try {
      const response = await api.get('/auth/me')
      setUser(response.data.data.user)
    } catch (err) {
      console.error('Get current user error:', err)
      user.value = null
      accessToken.value = null
      refreshToken.value = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  }

  return {
    // State
    user,
    accessToken,
    refreshToken,
    loading,
    error,
    requires2FA,
    tempEmail,
    tempPassword,
    // Getters
    isAuthenticated,
    userEmail,
    isEmailVerified,
    // Actions
    login,
    register,
    verify2FA,
    logout,
    getCurrentUser,
    clearError,
  }
})