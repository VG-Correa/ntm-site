// Nome do arquivo: Input.tsx
// Caminho: /src/components/ui/Input.tsx
// O que o código faz: Componente Input estilizado com Tailwind (focus/disabled) e suporte a ref
// Dependências externas: react

import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, Props>(function Input(props, ref) {
  const { className = '', disabled, ...rest } = props
  const classes = [
    'mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder-neutral-400',
    'focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-red-600',
    disabled ? 'opacity-60 pointer-events-none' : '',
    className,
  ]
    .join(' ')
    .trim()
  return <input {...rest} ref={ref} className={classes} aria-disabled={disabled} />
})

export default Input
