// Nome do arquivo: Toast.tsx
// Caminho: /src/components/ui/Toast.tsx
// O que o código faz: Toast simples posicionável
// Dependências externas: react

export default function Toast({ message }: { message: string }) {
  return (
    <div style={{ position: 'fixed', right: 16, bottom: 16, background: 'var(--color-neutral-900)', color: 'white', padding: '8px 12px', borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.08)' }} role="status">
      {message}
    </div>
  )
}
