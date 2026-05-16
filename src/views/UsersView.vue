<script setup lang="ts">
import { useRoles } from '@/composables/useRoles';
import { useUser } from '@/composables/useUsers';
import router from '@/router';
import type { UserPayload } from '@/types/user';
import { onMounted, reactive, ref } from 'vue';

    const isModalOpen = ref<boolean>(false)

    const { error, loading, users, fetchAllUsers } = useUser()
    const { postError, postLoading, postUser } = useUser()
    const { deleteError, deleteLoading, deleteUser } = useUser()

    const { roleError, roleLoading, roles, fetchAllRoles } = useRoles()

    onMounted(() => {
        fetchAllUsers()
        fetchAllRoles()
    })

    const showMoreUserInfo = (id: number) => {
        router.push({name: 'UserDetail', params: {id: id}})
    }

    const userData = reactive<UserPayload>({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        roles: []
    })

    const clearData = () => {
      userData.email = ""
      userData.firstName = ""
      userData.lastName = ""
      userData.password = ""
      userData.roles = []
    }

    const onSubmit = async () => {
      await postUser(userData)
      await fetchAllUsers()
      clearData()
    }

    const onDelete = async (id: number) => {
      await deleteUser(id)
      await fetchAllUsers()
    }

    const addRole = async (roleId: number) => {
      if (userData.roles.includes(roleId)) {
        const roles = userData.roles.filter((role) => role !== roleId)
        userData.roles = roles
        console.log(userData.roles)
      } else {
        userData.roles.push(roleId)
        console.log(userData.roles)
      }
    }

</script>

<template>
  <div class="space-y-6">
    
    <div 
      v-for="user in users" 
      :key="user.id"
      class="bg-gray-800 border border-gray-700 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300"
    >
      
      <div class="flex justify-between items-start">
        
        <div>
          <p class="text-lg font-semibold">
            {{ user.first_name + ' ' + user.last_name }}
          </p>

          <p class="text-sm text-gray-400 mt-1">
            {{ user.email }}
          </p>
        </div>

        <span 
          class="text-xs px-3 py-1 rounded-full"
          :class="user.is_active 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-red-500/20 text-red-400'"
        >
          {{ user.is_active ? 'Activo' : 'Inactivo' }}
        </span>

      </div>

      <div class="mt-4">
        <button 
          @click="showMoreUserInfo(user.id)"
          class="px-4 py-2 text-sm rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all duration-200 font-medium"
        >
          Ver información
        </button>
      </div>

      <div class="mt-4">
        <button 
          class="px-4 py-2 text-sm rounded-xl bg-red-600 hover:bg-red-400 transition-all duration-200 font-medium"
          @click="onDelete(user.id)"
        >
          Eliminar
        </button>
      </div>

    </div>

    <div v-if="loading" class="text-center text-gray-400">
      Cargando datos...
    </div>

    <div v-if="error" class="text-center text-red-400">
      Error al cargar datos
    </div>

    <div class="fixed bottom-6 right-6 z-50">
    <button
        class="px-5 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-black"
        @click="(() => {
            isModalOpen = true
            console.log(isModalOpen)
        })"
    >
        +
    </button>
    </div>

    <div 
    v-if="isModalOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >

    <div class="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-md p-6">

        <div class="flex justify-between items-center mb-6">
        <h2 class="text-lg font-semibold">
            Crear usuario
        </h2>

        <button 
            class="text-gray-400 hover:text-gray-200 transition"
            @click="(() => {
                isModalOpen = false
            })"
        >
            ✕
        </button>
        </div>

        <form class="space-y-4" @submit.prevent="onSubmit()">

        <div>
            <label class="block text-sm text-gray-400 mb-1">
            Email
            </label>
            <input 
            type="email"
            class="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            placeholder="correo@email.com"
            v-model="userData.email"
            />
        </div>

        <div>
            <label class="block text-sm text-gray-400 mb-1">
            Contraseña
            </label>
            <input 
            type="password"
            class="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            placeholder="********"
            v-model="userData.password"
            />
        </div>

        <div>
            <label class="block text-sm text-gray-400 mb-1">
            Nombre
            </label>
            <input 
            type="text"
            class="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            placeholder="Juan"
            v-model="userData.firstName"
            />
        </div>

        <div>
            <label class="block text-sm text-gray-400 mb-1">
            Apellido
            </label>
            <input 
            type="text"
            class="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            placeholder="Pérez"
            v-model="userData.lastName"
            />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-3">
            Roles
          </label>

          <div class="flex flex-wrap gap-2">

            <button
              v-for="role in roles"
              :key="role.id"
              type="button"
              class="px-4 py-2 rounded-xl border text-sm transition-all duration-200"
              :class="
                userData.roles.includes(role.id)
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
              "
              @click="addRole(role.id)"
            >
              {{ role.name }}
            </button>

          </div>
        </div>

        <div class="flex justify-end gap-3 pt-4">
            <button 
            type="button"
            class="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 transition text-sm"
            @click="(() => {
              isModalOpen = false
            })"
            >
            Cancelar
            </button>

            <button 
            type="submit"
            class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium"
            @click="onSubmit()"
            >
            Crear usuario
            </button>
        </div>

        </form>

    </div>
    </div>

  </div>
</template>