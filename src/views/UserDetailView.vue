<script setup lang="ts">
import { useUser } from '@/composables/useUsers';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

    const { error, loading, user, fetchUserById } = useUser()
    
    const route = useRoute()

    const userId = route.params.id

    onMounted(() => {
        fetchUserById(Number(userId))
    })
</script>

<template>
  <div class="max-w-2xl mx-auto">
    
    <div class="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-lg">
      
      <h1 class="text-xl font-semibold mb-6">
        Usuario seleccionado
      </h1>

      <p v-if="loading" class="text-gray-400">
        Cargando...
      </p>

      <p v-if="error" class="text-red-400">
        Error al buscar: {{ error }}
      </p>

      <div v-if="user" class="space-y-4">
        
        <div class="flex justify-between border-b border-gray-700 pb-2">
          <span class="text-gray-400">ID</span>
          <span>{{ user.id }}</span>
        </div>

        <div class="flex justify-between border-b border-gray-700 pb-2">
          <span class="text-gray-400">Email</span>
          <span>{{ user.email }}</span>
        </div>

        <div class="flex justify-between border-b border-gray-700 pb-2">
          <span class="text-gray-400">Nombre</span>
          <span>{{ user.first_name }}</span>
        </div>

        <div class="flex justify-between border-b border-gray-700 pb-2">
          <span class="text-gray-400">Apellido</span>
          <span>{{ user.last_name }}</span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-400">Estado</span>
          <span 
            :class="user.is_active 
              ? 'text-green-400' 
              : 'text-red-400'"
          >
            {{ user.is_active ? 'Activo' : 'Inactivo' }}
          </span>
        </div>

      </div>

    </div>

  </div>
</template>