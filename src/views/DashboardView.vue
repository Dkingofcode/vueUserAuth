<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Navbar -->
    <nav class="bg-white shadow-md">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-blue-600">User Auth System</h1>
        <button
          @click="handleLogout"
          class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Welcome Card -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 class="text-3xl font-bold mb-2">
            Welcome back, {{ authStore.user?.firstName || authStore.user?.username || 'User' }}! 👋
          </h2>
          <p class="text-gray-600">
            You're successfully logged in to your dashboard.
          </p>
        </div>

        <!-- User Info Card -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 class="text-xl font-bold mb-4 text-gray-800">Your Profile</h3>
          <div class="space-y-3">
            <div class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">Email:</span>
              <span class="text-gray-800">{{ authStore.user?.email }}</span>
            </div>
            <div class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">Username:</span>
              <span class="text-gray-800">{{ authStore.user?.username }}</span>
            </div>
            <div v-if="authStore.user?.firstName" class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">First Name:</span>
              <span class="text-gray-800">{{ authStore.user.firstName }}</span>
            </div>
            <div v-if="authStore.user?.lastName" class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">Last Name:</span>
              <span class="text-gray-800">{{ authStore.user.lastName }}</span>
            </div>
            <div class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">Role:</span>
              <span class="text-gray-800 capitalize">{{ authStore.user?.role }}</span>
            </div>
            <div class="flex border-b pb-2">
              <span class="font-medium text-gray-600 w-32">Email Verified:</span>
              <span :class="authStore.user?.isEmailVerified ? 'text-green-600' : 'text-red-600'">
                {{ authStore.user?.isEmailVerified ? '✓ Verified' : '✗ Not Verified' }}
              </span>
            </div>
            <div class="flex pb-2">
              <span class="font-medium text-gray-600 w-32">2FA Enabled:</span>
              <span :class="authStore.user?.twoFactorEnabled ? 'text-green-600' : 'text-gray-600'">
                {{ authStore.user?.twoFactorEnabled ? '✓ Enabled' : '✗ Disabled' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-blue-500 text-white rounded-lg shadow-md p-6">
            <h4 class="text-lg font-semibold mb-2">Account Status</h4>
            <p class="text-3xl font-bold">Active</p>
          </div>
          
          <div class="bg-green-500 text-white rounded-lg shadow-md p-6">
            <h4 class="text-lg font-semibold mb-2">Security Level</h4>
            <p class="text-3xl font-bold">
              {{ authStore.user?.twoFactorEnabled ? 'High' : 'Medium' }}
            </p>
          </div>
          
          <div class="bg-purple-500 text-white rounded-lg shadow-md p-6">
            <h4 class="text-lg font-semibold mb-2">Member Since</h4>
            <p class="text-xl font-bold">
              {{ authStore.user?.createdAt ? new Date(authStore.user.createdAt).toLocaleDateString() : 'N/A' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>