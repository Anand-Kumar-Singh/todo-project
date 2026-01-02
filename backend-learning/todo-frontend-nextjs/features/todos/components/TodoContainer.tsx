'use client'

import styled from '@emotion/styled'
import TodoHeader from './TodoHeader'
import TodoList from './TodoList'
import TodoFilters from './TodoFilters'
import TodoPagination from './TodoPagination'
import { useTodo } from '../context/TodoContext'

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
`

const ContentWrapper = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  margin-top: 2rem;
`

const ErrorMessage = styled.div`
  background-color: #fee;
  color: #c33;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  border: 1px solid #fcc;
`

const CloseButton = styled.button`
  float: right;
  background: none;
  border: none;
  color: #c33;
  cursor: pointer;
  font-size: 1.2rem;
  &:hover {
    opacity: 0.7;
  }
`

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem;
  font-size: 1.2rem;
  color: #666;
`

export default function TodoContainer() {
  const { error, loading, clearError } = useTodo()

  return (
    <Container>
      <TodoHeader />
      
      <ContentWrapper>
        {error && (
          <ErrorMessage>
            {error}
            <CloseButton onClick={clearError}>
              ×
            </CloseButton>
          </ErrorMessage>
        )}

        <TodoFilters />
        
        {loading ? (
          <LoadingSpinner>Loading todos...</LoadingSpinner>
        ) : (
          <>
            <TodoList />
            <TodoPagination />
          </>
        )}
      </ContentWrapper>
    </Container>
  )
}

