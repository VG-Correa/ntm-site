// Nome do arquivo: Card.tsx
// Caminho: /src/components/ui/Card.tsx
// O que o código faz: Card simples com sombra e padding
// Dependências externas: react

import React from 'react'

export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-md shadow-md bg-white">
      {children}
    </div>
  )
}
