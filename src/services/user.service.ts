import { type UserApiError } from "@/types/error/user-api-error";
import { type UserPayload, type UserResponse } from "@/types/user";
import axios from "axios";

export const userService = {
    async getUserById(id: number): Promise<UserResponse> {
        try {
            const response = await axios.get<UserResponse>(`http://localhost:3005/user/${id}`)

            return response.data
            
        } catch (error) {
            if (axios.isAxiosError<UserApiError>(error)) {
                console.error(error.response?.data.message);
                console.error(error.response?.status);
                throw error
            } else {
                throw error;
            }
        }
    },

    async getAllUsers(): Promise<UserResponse[]>{
        try {
            const response = await axios.get<UserResponse[]>('http://localhost:3005/user/all')

            return response.data

        } catch (error) {
            if (axios.isAxiosError<UserApiError>(error)) {
                console.error(error.response?.data.message);
                console.error(error.response?.status);
                throw error
            } else {
                throw error;
            }
        }
    },

    async postUser(userData: UserPayload) {
        try {
            await axios.post('http://localhost:3005/user/create', {
                ...userData,
                isActive: true
            })
        } catch (error) {
            if (axios.isAxiosError<UserApiError>(error)) {
                console.error(error.response?.data.message);
                console.error(error.response?.status);
                throw error
            } else {
                throw error;
            }
        }
    },

    async deleteUser(id: number) {
        try {
            await axios.delete(`http://localhost:3005/user/${id}`)
        } catch (error) {
            if (axios.isAxiosError<UserApiError>(error)) {
                console.error(error.response?.data.message);
                console.error(error.response?.status);
                throw error
            } else {
                throw error;
            }
        }
    }

}