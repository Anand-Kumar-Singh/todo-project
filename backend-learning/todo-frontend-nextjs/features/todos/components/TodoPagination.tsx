'use client'

import styled from '@emotion/styled'
import { useTodo } from '../context/TodoContext'

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #f0f0f0;
`

const PageInfo = styled.span`
  color: #666;
  font-size: 0.9rem;
  margin: 0 1rem;
`

const Button = styled.button<{ disabled?: boolean }>`
  padding: 0.5rem 1rem;
  border: 2px solid #e0e0e0;
  background: white;
  color: #333;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    border-color: #667eea;
    color: #667eea;
    background: #f0f4ff;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${(props) =>
    props['aria-current'] === 'page' &&
    `
      background: #667eea;
      color: white;
      border-color: #667eea;
    `}
`

const PageNumbers = styled.div`
  display: flex;
  gap: 0.25rem;
`

const Ellipsis = styled.span`
  padding: 0.5rem;
`

export default function TodoPagination() {
  const { pagination, filters, setFilters, fetchTodos } = useTodo()

  const handlePageChange = (newPage: number) => {
    const newFilters = { ...filters, page: newPage }
    setFilters(newFilters)
    fetchTodos(newFilters)
  }

  const generatePageNumbers = () => {
    const pages: (number | string)[] = []
    const totalPages = pagination.totalPages
    const currentPage = pagination.page

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 0; i < totalPages; i++) {
        pages.push(i)
      }
    } else {
      // Show first page
      pages.push(0)

      if (currentPage > 3) {
        pages.push('...')
      }

      // Show pages around current
      const start = Math.max(1, currentPage - 1)
      const end = Math.min(totalPages - 2, currentPage + 1)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < totalPages - 4) {
        pages.push('...')
      }

      // Show last page
      pages.push(totalPages - 1)
    }

    return pages
  }

  if (pagination.totalPages <= 1) {
    return null
  }

  return (
    <PaginationContainer>
      <Button
        onClick={() => handlePageChange(pagination.page - 1)}
        disabled={pagination.first}
      >
        Previous
      </Button>

      <PageNumbers>
        {generatePageNumbers().map((page, index) => {
          if (page === '...') {
            return (
              <Ellipsis key={`ellipsis-${index}`}>
                ...
              </Ellipsis>
            )
          }

          const pageNum = page as number
          return (
            <Button
              key={pageNum}
              onClick={() => handlePageChange(pageNum)}
              aria-current={pageNum === pagination.page ? 'page' : undefined}
            >
              {pageNum + 1}
            </Button>
          )
        })}
      </PageNumbers>

      <Button
        onClick={() => handlePageChange(pagination.page + 1)}
        disabled={pagination.last}
      >
        Next
      </Button>

      <PageInfo>
        Page {pagination.page + 1} of {pagination.totalPages}
      </PageInfo>
    </PaginationContainer>
  )
}

