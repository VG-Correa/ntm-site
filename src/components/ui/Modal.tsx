// Nome do arquivo: Modal.tsx
// Caminho: /src/components/ui/Modal.tsx
// O que o código faz: Modal acessível simples (controlado via prop open)
// Dependências externas: react

import React from 'react'

export default function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div className="relative bg-gray-50 dark:bg-brand-800 p-6 rounded-xl shadow-2xl z-60 max-w-2xl w-full border border-brand-700/30 text-gray-800 dark:text-brand-100">
        {children}
        <button 
          onClick={onClose} 
          className="mt-4 px-4 py-2 text-sm font-medium text-brand-100 hover:text-white rounded-md border border-brand-700/30 hover:border-fire-500/50 transition-colors"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}
