import axios from 'axios'
import { Todo, TodoRequest, PagedResponse, TodoFilters } from '../types/todo.types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081/api'

const api = axios.create({
  baseURL: `${API_URL}/todos`,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const todoApi = {
  /**
   * Get all todos with optional filters
   */
  getAllTodos: async (filters?: TodoFilters): Promise<PagedResponse<Todo>> => {
    const params = new URLSearchParams()
    
    if (filters?.page !== undefined) params.append('page', filters.page.toString())
    if (filters?.size !== undefined) params.append('size', filters.size.toString())
    if (filters?.sortBy) params.append('sortBy', filters.sortBy)
    if (filters?.sortDir) params.append('sortDir', filters.sortDir)
    if (filters?.completed !== undefined) params.append('completed', filters.completed.toString())
    if (filters?.search) params.append('search', filters.search)

    const response = await api.get<PagedResponse<Todo>>(`?${params.toString()}`)
    return response.data
  },

  /**
   * Get todo by ID
   */
  getTodoById: async (id: number): Promise<Todo> => {
    const response = await api.get<Todo>(`/${id}`)
    return response.data
  },

  /**
   * Create new todo
   */
  createTodo: async (todo: TodoRequest): Promise<Todo> => {
    const response = await api.post<Todo>('', todo)
    return response.data
  },

  /**
   * Update todo
   */
  updateTodo: async (id: number, todo: Partial<TodoRequest>): Promise<Todo> => {
    const response = await api.put<Todo>(`/${id}`, todo)
    return response.data
  },

  /**
   * Delete todo
   */
  deleteTodo: async (id: number): Promise<void> => {
    await api.delete(`/${id}`)
  },
}

