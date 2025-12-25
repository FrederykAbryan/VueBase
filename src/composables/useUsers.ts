import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { getUsers, getUser, createUser, updateUser, deleteUser } from '@/api/services/userService'
import type { User } from '@/types'

// Query keys for cache management
export const userKeys = {
    all: ['users'] as const,
    lists: () => [...userKeys.all, 'list'] as const,
    list: (filters: string) => [...userKeys.lists(), { filters }] as const,
    details: () => [...userKeys.all, 'detail'] as const,
    detail: (id: number) => [...userKeys.details(), id] as const,
}

// Fetch all users
export function useUsers() {
    return useQuery({
        queryKey: userKeys.lists(),
        queryFn: getUsers,
    })
}

// Fetch single user
export function useUser(id: number) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => getUser(id),
        enabled: id > 0,
    })
}

// Create user mutation
export function useCreateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (userData: Partial<User>) => createUser(userData),
        onSuccess: () => {
            // Invalidate and refetch users list
            queryClient.invalidateQueries({ queryKey: userKeys.lists() })
        },
    })
}

// Update user mutation
export function useUpdateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<User> }) => updateUser(id, data),
        onSuccess: (_, variables) => {
            // Invalidate specific user and list
            queryClient.invalidateQueries({ queryKey: userKeys.detail(variables.id) })
            queryClient.invalidateQueries({ queryKey: userKeys.lists() })
        },
    })
}

// Delete user mutation
export function useDeleteUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: number) => deleteUser(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.lists() })
        },
    })
}
