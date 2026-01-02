'use client'

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { Todo, TodoRequest, TodoFilters } from '../types/todo.types'
import { todoApi } from '../api/todoApi'

interface TodoContextType {
  todos: Todo[]
  loading: boolean
  error: string | null
  filters: TodoFilters
  pagination: {
    page: number
    size: number
    totalElements: number
    totalPages: number
    first: boolean
    last: boolean
  }
  fetchTodos: (filters?: TodoFilters) => Promise<void>
  createTodo: (todo: TodoRequest) => Promise<void>
  updateTodo: (id: number, todo: Partial<TodoRequest>) => Promise<void>
  deleteTodo: (id: number) => Promise<void>
  setFilters: (filters: TodoFilters) => void
  clearError: () => void
}

const TodoContext = createContext<TodoContextType | undefined>(undefined)

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<TodoFilters>({
    page: 0,
    size: 10,
    sortBy: 'createdAt',
    sortDir: 'desc',
  })
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: false,
  })
  
  // Use ref to track if component has mounted to prevent double fetch
  const hasMounted = useRef(false)

  const fetchTodos = useCallback(async (newFilters?: TodoFilters) => {
    setLoading(true)
    setError(null)
    try {
      const activeFilters = newFilters || filters
      const response = await todoApi.getAllTodos(activeFilters)
      setTodos(response.content)
      setPagination({
        page: response.page,
        size: response.size,
        totalElements: response.totalElements,
        totalPages: response.totalPages,
        first: response.first,
        last: response.last,
      })
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch todos')
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
    }
  }, [filters])

  const createTodo = useCallback(async (todo: TodoRequest) => {
    setLoading(true)
    setError(null)
    try {
      await todoApi.createTodo(todo)
      await fetchTodos()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create todo')
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchTodos])

  const updateTodo = useCallback(async (id: number, todo: Partial<TodoRequest>) => {
    setLoading(true)
    setError(null)
    try {
      await todoApi.updateTodo(id, todo)
      await fetchTodos()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update todo')
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchTodos])

  const deleteTodo = useCallback(async (id: number) => {
    setLoading(true)
    setError(null)
    try {
      await todoApi.deleteTodo(id)
      await fetchTodos()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete todo')
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchTodos])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  useEffect(() => {
    // Prevent double fetch on initial mount (React Strict Mode in development)
    if (!hasMounted.current) {
      hasMounted.current = true
      fetchTodos(filters)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        filters,
        pagination,
        fetchTodos,
        createTodo,
        updateTodo,
        deleteTodo,
        setFilters,
        clearError,
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

export const useTodo = () => {
  const context = useContext(TodoContext)
  if (context === undefined) {
    throw new Error('useTodo must be used within a TodoProvider')
  }
  return context
}

