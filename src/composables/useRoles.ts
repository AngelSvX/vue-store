import { roleService } from "@/services/role.service"
import type { RolePayload } from "@/types/role"
import { ref } from "vue"

export function useRoles() {

    const roleLoading = ref<boolean>(false)
    const roleError = ref<string | null>(null)
    const roles = ref<RolePayload[]>([])

    const fetchAllRoles = async () => {
        roleError.value = null
        roleLoading.value = true
        try {
            roles.value = await roleService.getAllRoles()
        } catch (e) {
            roleError.value = e instanceof Error ? e.message : 'Error desconocido'
        } finally {
            roleLoading.value = false
        }
    }

    return {
        roleLoading,
        roleError,
        roles,
        fetchAllRoles
    }
}