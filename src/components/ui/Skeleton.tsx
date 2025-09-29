// Nome do arquivo: Skeleton.tsx
// Caminho: /src/components/ui/Skeleton.tsx
// O que o código faz: Placeholder skeleton para estados de loading
// Dependências externas: react

export default function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      style={{
        background: 'var(--color-neutral-100)',
        borderRadius: '6px',
        height: '1rem',
      }}
      className={className}
    />
  )
}
