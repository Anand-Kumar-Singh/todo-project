'use client'

import { useState } from 'react'
import styled from '@emotion/styled'
import { Todo } from '../types/todo.types'
import { useTodo } from '../context/TodoContext'
import TodoEditForm from './TodoEditForm'

const Item = styled.li`
  background: #fff;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
    transform: translateY(-2px);
  }

  ${(props: { completed: boolean }) =>
    props.completed &&
    `
      opacity: 0.7;
      background: #f9f9f9;
    `}
`

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
`

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin: 0;
  flex: 1;
  text-decoration: ${(props: { completed: boolean }) =>
    props.completed ? 'line-through' : 'none'};
`

const Description = styled.p`
  color: #666;
  font-size: 0.95rem;
  margin: 0.5rem 0;
  line-height: 1.5;
`

const MetaInfo = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
  color: #999;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
`

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`

const Button = styled.button<{ variant?: 'primary' | 'danger' | 'secondary' }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) => {
    switch (props.variant) {
      case 'primary':
        return `
          background: #667eea;
          color: white;
          &:hover {
            background: #5568d3;
          }
        `
      case 'danger':
        return `
          background: #ef4444;
          color: white;
          &:hover {
            background: #dc2626;
          }
        `
      case 'secondary':
        return `
          background: #f3f4f6;
          color: #374151;
          &:hover {
            background: #e5e7eb;
          }
        `
      default:
        return `
          background: #f3f4f6;
          color: #374151;
          &:hover {
            background: #e5e7eb;
          }
        `
    }
  }}
`

const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #667eea;
`

const Badge = styled.span<{ completed: boolean }>`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  background: ${(props) => (props.completed ? '#10b981' : '#f59e0b')};
  color: white;
`

const ContentWrapper = styled.div`
  flex: 1;
`

const CheckboxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
`

interface TodoItemProps {
  todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
  const { updateTodo, deleteTodo } = useTodo()
  const [isEditing, setIsEditing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleToggleComplete = async () => {
    try {
      await updateTodo(todo.id, { 
        title: todo.title,
        description: todo.description,
        completed: !todo.completed 
      })
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this todo?')) return
    
    setIsDeleting(true)
    try {
      await deleteTodo(todo.id)
    } catch (error) {
      console.error('Failed to delete todo:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (isEditing) {
    return (
      <TodoEditForm
        todo={todo}
        onCancel={() => setIsEditing(false)}
        onSave={() => setIsEditing(false)}
      />
    )
  }

  return (
    <Item completed={todo.completed}>
      <ItemHeader>
        <ContentWrapper>
          <CheckboxRow>
            <Checkbox
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggleComplete}
            />
            <Title completed={todo.completed}>{todo.title}</Title>
            <Badge completed={todo.completed}>
              {todo.completed ? 'Done' : 'Pending'}
            </Badge>
          </CheckboxRow>
          {todo.description && (
            <Description>{todo.description}</Description>
          )}
        </ContentWrapper>
      </ItemHeader>

      <MetaInfo>
        <span>Created: {formatDate(todo.createdAt)}</span>
        {todo.updatedAt !== todo.createdAt && (
          <span>Updated: {formatDate(todo.updatedAt)}</span>
        )}
      </MetaInfo>

      <Actions>
        <Button variant="secondary" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
      </Actions>
    </Item>
  )
}

