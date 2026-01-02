'use client'

import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { useTodo } from '../context/TodoContext'
import TodoItem from './TodoItem'
import EmptyState from './EmptyState'

const ListContainer = styled.div`
  margin: 2rem 0;
`

const ListHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
`

const TodoCount = styled.span`
  font-size: 1rem;
  color: #666;
  font-weight: 500;
`

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

export default function TodoList() {
  const { todos, pagination } = useTodo()

  if (todos.length === 0) {
    return <EmptyState />
  }

  return (
    <ListContainer>
      <ListHeader>
        <TodoCount>
          Showing {todos.length} of {pagination.totalElements} todos
        </TodoCount>
      </ListHeader>
      <List>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </List>
    </ListContainer>
  )
}

