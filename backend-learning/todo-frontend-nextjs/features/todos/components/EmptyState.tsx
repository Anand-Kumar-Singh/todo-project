'use client'

import styled from '@emotion/styled'
import { css } from '@emotion/react'

const Container = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #666;
`

const Icon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`

const Message = styled.p`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #999;
`

const SubMessage = styled.p`
  font-size: 0.9rem;
  color: #bbb;
`

export default function EmptyState() {
  return (
    <Container>
      <Icon>📝</Icon>
      <Message>No todos found</Message>
      <SubMessage>Create your first todo to get started!</SubMessage>
    </Container>
  )
}

