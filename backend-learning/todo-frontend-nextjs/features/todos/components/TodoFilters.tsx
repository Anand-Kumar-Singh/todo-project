'use client'

import { useState } from 'react'
import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { useTodo } from '../context/TodoContext'
import TodoAddForm from './TodoAddForm'

const FiltersContainer = styled.div`
  margin-bottom: 2rem;
`

const FiltersRow = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 8px;
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 150px;
`

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 500;
  color: #666;
`

const Input = styled.input`
  padding: 0.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.9rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Select = styled.select`
  padding: 0.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.9rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Button = styled.button`
  padding: 0.5rem 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  align-self: flex-end;

  &:hover {
    background: #5568d3;
  }
`

const ClearButton = styled.button`
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  color: #374151;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  align-self: flex-end;

  &:hover {
    background: #e5e7eb;
  }
`

export default function TodoFilters() {
  const { filters, setFilters, fetchTodos } = useTodo()
  const [localFilters, setLocalFilters] = useState({
    search: filters.search || '',
    completed: filters.completed !== undefined ? String(filters.completed) : '',
    sortBy: filters.sortBy || 'createdAt',
    sortDir: filters.sortDir || 'desc',
  })

  const handleFilterChange = (key: string, value: string) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleApplyFilters = () => {
    const newFilters = {
      page: 0, // Reset to first page
      size: filters.size || 10,
      sortBy: localFilters.sortBy,
      sortDir: localFilters.sortDir as 'asc' | 'desc',
      ...(localFilters.search && { search: localFilters.search }),
      ...(localFilters.completed !== '' && {
        completed: localFilters.completed === 'true',
      }),
    }
    setFilters(newFilters)
    fetchTodos(newFilters)
  }

  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      completed: '',
      sortBy: 'createdAt',
      sortDir: 'desc' as 'asc' | 'desc',
    }
    setLocalFilters(clearedFilters)
    const newFilters = {
      page: 0,
      size: filters.size || 10,
      sortBy: 'createdAt',
      sortDir: 'desc' as const,
    }
    setFilters(newFilters)
    fetchTodos(newFilters)
  }

  return (
    <FiltersContainer>
      <TodoAddForm />
      
      <FiltersRow>
        <FilterGroup>
          <Label>Search</Label>
          <Input
            type="text"
            placeholder="Search todos..."
            value={localFilters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleApplyFilters()}
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Status</Label>
          <Select
            value={localFilters.completed}
            onChange={(e) => handleFilterChange('completed', e.target.value)}
          >
            <option value="">All</option>
            <option value="false">Pending</option>
            <option value="true">Completed</option>
          </Select>
        </FilterGroup>

        <FilterGroup>
          <Label>Sort By</Label>
          <Select
            value={localFilters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="createdAt">Created Date</option>
            <option value="title">Title</option>
            <option value="updatedAt">Updated Date</option>
          </Select>
        </FilterGroup>

        <FilterGroup>
          <Label>Order</Label>
          <Select
            value={localFilters.sortDir}
            onChange={(e) => handleFilterChange('sortDir', e.target.value)}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </Select>
        </FilterGroup>

        <Button onClick={handleApplyFilters}>Apply Filters</Button>
        <ClearButton onClick={handleClearFilters}>Clear</ClearButton>
      </FiltersRow>
    </FiltersContainer>
  )
}

