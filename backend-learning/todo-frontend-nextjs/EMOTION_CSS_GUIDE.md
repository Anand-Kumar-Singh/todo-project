# Emotion CSS-in-JS Guide

## 🎨 What is Emotion?

**Emotion** is a CSS-in-JS library that allows you to write CSS styles directly in your JavaScript/TypeScript files.

## 📚 Key Concepts

### 1. Styled Components

Create styled components using `styled`:

```tsx
import styled from '@emotion/styled'

const Button = styled.button`
  padding: 0.75rem;
  background: #667eea;
  color: white;
  border-radius: 6px;
  
  &:hover {
    background: #5568d3;
  }
`

// Usage
<Button>Click Me</Button>
```

### 2. CSS Prop

Use `css` prop for inline styles:

```tsx
import { css } from '@emotion/react'

<div css={css`
  padding: 1rem;
  background: #f0f0f0;
`}>
  Content
</div>
```

### 3. Dynamic Styling

Styles can change based on props:

```tsx
const Button = styled.button<{ variant: 'primary' | 'secondary' }>`
  padding: 0.75rem;
  
  ${props => props.variant === 'primary' 
    ? css`background: #667eea;` 
    : css`background: #f3f4f6;`
  }
`

// Usage
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
```

## 🎯 Examples in Our Project

### Example 1: Basic Styled Component

```tsx
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`
```

### Example 2: Props-Based Styling

```tsx
const Item = styled.li<{ completed: boolean }>`
  background: #fff;
  border: 2px solid #e0e0e0;
  
  ${props => props.completed && css`
    opacity: 0.7;
    background: #f9f9f9;
  `}
`
```

### Example 3: Hover Effects

```tsx
const Button = styled.button`
  background: #667eea;
  transition: all 0.2s ease;
  
  &:hover {
    background: #5568d3;
    transform: translateY(-1px);
  }
`
```

### Example 4: Conditional CSS

```tsx
<Title completed={todo.completed}>
  {todo.title}
</Title>

const Title = styled.h3<{ completed: boolean }>`
  text-decoration: ${props => 
    props.completed ? 'line-through' : 'none'
  };
`
```

## ✅ Benefits

1. **Scoped Styles** - No CSS conflicts
2. **Dynamic** - Styles based on props/state
3. **Co-located** - Styles with components
4. **Type Safe** - TypeScript support
5. **Performance** - Optimized CSS generation

## 🎓 Best Practices

1. **Use styled for reusable components**
2. **Use css prop for one-off styles**
3. **Extract common styles to variables**
4. **Use TypeScript for prop types**
5. **Keep styles close to components**

---

**Emotion makes styling in React easy and powerful! 🎨**

