import { userService } from "@/services/user.service"
import { type UserPayload, type UserResponse } from "@/types/user"
import { ref } from "vue"

export function useUser() {
    const user = ref<UserResponse | null>(null)
    const users = ref<UserResponse[]>([])
    const error = ref<string | null>(null)
    const loading = ref<boolean>(false)

    const postError = ref<string | null>(null)
    const postLoading = ref<boolean>(false)
    
    const deleteError = ref<string | null>(null)
    const deleteLoading = ref<boolean>(false)

    const fetchUserById = async (id: number) => {
        error.value = null
        loading.value = true
        try {
            user.value = await userService.getUserById(id)
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
        } finally {
            loading.value = false
        }
    }

    const fetchAllUsers = async () => {
        error.value = null
        loading.value = true
        try {
            users.value = await userService.getAllUsers()
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
        } finally {
            loading.value = false
        }
    }

    const postUser = async (userData: UserPayload) => {
        postError.value = null
        postLoading.value = true
        try {
            await userService.postUser(userData)
        } catch (e) {
            postError.value = e instanceof Error ? e.message : 'Error desconocido'
        } finally {
            postLoading.value = false
        }
    }

    const deleteUser = async (id: number) => {
        deleteError.value = null
        deleteLoading.value = true
        try {
            await userService.deleteUser(id)
        } catch (e) {
            deleteError.value = e instanceof Error ? e.message : 'Error desconocido'
        } finally {
            deleteLoading.value = false
        }
    }

    return {
        error,
        loading,
        user,
        users,
        postError,
        postLoading,
        deleteError,
        deleteLoading,
        fetchUserById,
        fetchAllUsers,
        postUser,
        deleteUser
    }
}