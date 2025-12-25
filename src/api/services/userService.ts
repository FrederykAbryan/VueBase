import { request } from '../axios'
import type { User } from '@/types'

const BASE_PATH = '/users'

// JSONPlaceholder user type (for demo)
interface JsonPlaceholderUser {
    id: number
    name: string
    username: string
    email: string
    address: {
        street: string
        suite: string
        city: string
        zipcode: string
    }
    phone: string
    website: string
    company: {
        name: string
        catchPhrase: string
        bs: string
    }
}

// Transform API response to our User type
function transformUser(apiUser: JsonPlaceholderUser): User {
    return {
        id: apiUser.id,
        name: apiUser.name,
        email: apiUser.email,
        role: apiUser.company.name,
        status: apiUser.id % 3 === 0 ? 'pending' : apiUser.id % 2 === 0 ? 'inactive' : 'active',
        createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    }
}

// Get all users
export async function getUsers(): Promise<User[]> {
    const users = await request<JsonPlaceholderUser[]>({
        method: 'GET',
        url: BASE_PATH,
    })
    return users.map(transformUser)
}

// Get single user
export async function getUser(id: number): Promise<User> {
    const user = await request<JsonPlaceholderUser>({
        method: 'GET',
        url: `${BASE_PATH}/${id}`,
    })
    return transformUser(user)
}

// Create user (demo - won't persist on JSONPlaceholder)
export async function createUser(userData: Partial<User>): Promise<User> {
    const response = await request<JsonPlaceholderUser>({
        method: 'POST',
        url: BASE_PATH,
        data: userData,
    })
    return transformUser(response)
}

// Update user (demo - won't persist on JSONPlaceholder)
export async function updateUser(id: number, userData: Partial<User>): Promise<User> {
    const response = await request<JsonPlaceholderUser>({
        method: 'PUT',
        url: `${BASE_PATH}/${id}`,
        data: userData,
    })
    return transformUser(response)
}

// Delete user (demo - won't persist on JSONPlaceholder)
export async function deleteUser(id: number): Promise<void> {
    await request({
        method: 'DELETE',
        url: `${BASE_PATH}/${id}`,
    })
}
