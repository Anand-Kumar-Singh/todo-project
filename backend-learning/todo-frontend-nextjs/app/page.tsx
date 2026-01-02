'use client'

import { TodoProvider } from '@/features/todos/context/TodoContext'
import TodoContainer from '@/features/todos/components/TodoContainer'

export default function Home() {
  return (
    <TodoProvider>
      <TodoContainer />
    </TodoProvider>
  )
}

