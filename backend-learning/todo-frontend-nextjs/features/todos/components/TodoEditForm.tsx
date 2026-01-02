'use client'

import { useState } from 'react'
import styled from '@emotion/styled'
import { Todo } from '../types/todo.types'
import { useTodo } from '../context/TodoContext'

const Form = styled.form`
  background: #fff;
  border: 2px solid #667eea;
  border-radius: 8px;
  padding: 1.5rem;
`

const FormGroup = styled.div`
  margin-bottom: 1rem;
`

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
`

const CheckboxLabel = styled(Label)`
  margin: 0;
  cursor: pointer;
`

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  transition: border-color 0.2s;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #667eea;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.5rem;
`

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) =>
    props.variant === 'primary'
      ? `
          background: #667eea;
          color: white;
          &:hover {
            background: #5568d3;
          }
        `
      : `
          background: #f3f4f6;
          color: #374151;
          &:hover {
            background: #e5e7eb;
          }
        `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

interface TodoEditFormProps {
  todo: Todo
  onCancel: () => void
  onSave: () => void
}

export default function TodoEditForm({ todo, onCancel, onSave }: TodoEditFormProps) {
  const { updateTodo } = useTodo()
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description)
  const [completed, setCompleted] = useState(todo.completed)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateTodo(todo.id, { title, description, completed })
      onSave()
    } catch (error) {
      console.error('Failed to update todo:', error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={saving}
        />
      </FormGroup>

      <FormGroup>
        <Label htmlFor="description">Description</Label>
        <TextArea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={saving}
        />
      </FormGroup>

      <FormGroup>
        <CheckboxWrapper>
          <Checkbox
            id="completed"
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            disabled={saving}
          />
          <CheckboxLabel htmlFor="completed">
            Mark as completed
          </CheckboxLabel>
        </CheckboxWrapper>
      </FormGroup>

      <ButtonGroup>
        <Button type="submit" variant="primary" disabled={saving || !title.trim()}>
          {saving ? 'Saving...' : 'Save'}
        </Button>
        <Button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
      </ButtonGroup>
    </Form>
  )
}

