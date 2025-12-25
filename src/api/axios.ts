import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig } from 'axios'

// Create axios instance with default config
const axiosInstance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        // You can add auth token here
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        // Handle common errors
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // Handle unauthorized
                    console.error('Unauthorized - redirecting to login')
                    break
                case 403:
                    console.error('Forbidden')
                    break
                case 404:
                    console.error('Not found')
                    break
                case 500:
                    console.error('Server error')
                    break
            }
        }
        return Promise.reject(error)
    }
)

// Generic request function
export async function request<T>(config: AxiosRequestConfig): Promise<T> {
    const response = await axiosInstance.request<T>(config)
    return response.data
}

export default axiosInstance
