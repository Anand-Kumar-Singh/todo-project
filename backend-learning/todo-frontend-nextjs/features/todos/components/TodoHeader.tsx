'use client'

import styled from '@emotion/styled'
import { css } from '@emotion/react'

const Header = styled.header`
  text-align: center;
  padding: 2rem 0;
`

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  font-weight: 300;
`

export default function TodoHeader() {
  return (
    <Header>
      <Title>Todo App</Title>
      <Subtitle>Manage your tasks efficiently</Subtitle>
    </Header>
  )
}

