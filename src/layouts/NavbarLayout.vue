<script setup lang="ts">
import { useRouter } from 'vue-router';

    const router = useRouter()

    const goBack = () => {
        router.back()
    }

</script>

<template>
  <div class="min-h-screen bg-gray-900 text-gray-100">

    <header class="flex items-center gap-4 px-6 py-4 border-b border-gray-800">
      <button 
        @click="goBack"
        class="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition-all duration-200 text-sm font-medium"
      >
        ← Volver
      </button>

      <h1 class="text-lg font-semibold tracking-wide">
        Panel
      </h1>
    </header>

    <main class="p-6">
      <RouterView />
    </main>

  </div>
</template>