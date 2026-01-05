<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 py-8">
    <div class="max-w-md w-full p-8 bg-white rounded-lg shadow-md">
      <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">Register</h2>
      
      <!-- Error Message -->
      <div v-if="authStore.error" class="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
        {{ authStore.error }}
      </div>

      <!-- Register Form -->
      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">Email *</label>
          <input
            v-model="formData.email"
            type="email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">Username *</label>
          <input
            v-model="formData.username"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Choose a username"
            required
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">First Name</label>
          <input
            v-model="formData.firstName"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your first name"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">Last Name</label>
          <input
            v-model="formData.lastName"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your last name"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">Password *</label>
          <input
            v-model="formData.password"
            type="password"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Create a password"
            required
            minlength="8"
          />
          <p class="text-xs text-gray-500 mt-1">
            Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
          </p>
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2 font-medium">Confirm Password *</label>
          <input
            v-model="formData.confirmPassword"
            type="password"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Confirm your password"
            required
          />
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {{ authStore.loading ? 'Registering...' : 'Register' }}
        </button>
      </form>

      <p class="mt-6 text-center text-gray-600">
        Already have an account?
        <RouterLink to="/login" class="text-blue-500 hover:underline font-medium">
          Login
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  firstName: '',
  lastName: '',
})

const handleSubmit = async () => {
  authStore.clearError()

  if (formData.value.password !== formData.value.confirmPassword) {
    alert('Passwords do not match!')
    return
  }

  const { confirmPassword, ...userData } = formData.value
  
  try {
    await authStore.register(userData)
    router.push('/dashboard')
  } catch (err) {
    console.error('Registration error:', err)
  }
}
</script>