// User type definition
export interface User {
    id: number
    name: string
    email: string
    role: string
    status: 'active' | 'inactive' | 'pending'
    createdAt: string
}

// API Response types
export interface ApiResponse<T> {
    data: T
    message?: string
    success: boolean
}

export interface PaginatedResponse<T> {
    data: T[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}

// Form types
export interface LoginFormData {
    email: string
    password: string
    rememberMe?: boolean
}

export interface UserFormData {
    name: string
    email: string
    role: string
    status: 'active' | 'inactive' | 'pending'
}
