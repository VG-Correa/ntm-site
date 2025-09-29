// Nome do arquivo: Contact.tsx
// Caminho: /src/pages/Contact.tsx
// O que o código faz: Página de contato com formulário simples (client-side only)
// Dependências externas: react

import { useState } from 'react'
import Button from '../components/ui/Button'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // placeholder: aqui você chamaria API de envio
    setSent(true)
  }

  return (
    <main className="py-12">
      <div className="container mx-auto px-4 max-w-lg">
        <h1 className="text-2xl font-bold mb-4">Fale conosco</h1>
        {sent ? (
          <p className="text-green-600">Mensagem enviada, responderemos em breve.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm">Nome</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </label>

            <label className="block">
              <span className="text-sm">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border rounded-md p-2" required />
            </label>

            <label className="block">
              <span className="text-sm">Mensagem</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 block w-full border rounded-md p-2" rows={5} required />
            </label>

            <div>
              <Button variant="primary" type="submit">Enviar</Button>
            </div>
          </form>
        )}
      </div>
    </main>
  )
}
