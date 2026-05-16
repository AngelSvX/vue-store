export interface UserResponse {
    id: number,
    email: string,
    first_name: string,
    last_name: string,
    is_active: boolean,
    created_at: string,
    updated_at: string
}

export interface UserPayload {
    email: string,
    password: string
    firstName: string,
    lastName: string,
    roles: number[]
}