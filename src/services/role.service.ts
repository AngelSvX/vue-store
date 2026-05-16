import type { RoleApiError } from "@/types/error/role-api-error";
import type { RolePayload } from "@/types/role";
import axios from "axios";

export const roleService = {

    async getAllRoles(): Promise<RolePayload[]>{
        try {
            const response = await axios.get<RolePayload[]>('http://localhost:3005/role/all')

            return response.data

        } catch (error) {
            if (axios.isAxiosError<RoleApiError>(error)) {
                console.error(error.response?.data.message);
                console.error(error.response?.status);
                throw error
            } else {
                throw error;
            }
        }
    }

}