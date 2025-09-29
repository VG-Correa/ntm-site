// Nome do arquivo: Button.tsx
// Caminho: /src/components/ui/Button.tsx
// O que o código faz: Componente Button estilizado com Tailwind (variants/size) com suporte a ref
// Dependências externas: react

import React from 'react'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const baseClass = 'inline-flex items-center justify-center rounded-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

const sizeToClass: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-3 text-lg',
}

function variantToClass(variant: NonNullable<ButtonProps['variant']>): string {
  if (variant === 'ghost') {
    return 'border border-neutral-300 bg-transparent text-neutral-800 hover:bg-neutral-100 focus-visible:ring-yellow-300'
  }
  return 'bg-red-600 text-white shadow-md hover:bg-red-700 focus-visible:ring-yellow-300'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', children, className = '', ...rest }, ref) {
  const classes = [baseClass, sizeToClass[size], variantToClass(variant), className].join(' ').trim()
  return (
    <button ref={ref} className={classes} {...rest}>
      {children}
    </button>
  )
})

export default Button
