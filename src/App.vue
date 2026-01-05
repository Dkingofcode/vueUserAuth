<template>
  <RouterView />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()

onMounted(() => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    authStore.getCurrentUser()
  }
})
</script>