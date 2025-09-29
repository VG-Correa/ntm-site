// Nome do arquivo: About.tsx
// Caminho: /src/pages/About.tsx
// O que o código faz: Página Sobre com missão, visão e valores.
// Dependências externas: react

export default function About() {
  return (
    <main className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-2xl font-bold mb-4">Sobre a NTM</h1>
        <section>
          <h2 className="font-semibold">Missão</h2>
          <p className="text-neutral-600">Entregar soluções digitais de alto impacto e confiabilidade.</p>
        </section>

        <section className="mt-4">
          <h2 className="font-semibold">Visão</h2>
          <p className="text-neutral-600">Ser referência em tecnologia e inovação.</p>
        </section>

        <section className="mt-4">
          <h2 className="font-semibold">Valores</h2>
          <ul className="list-disc pl-5 text-neutral-600">
            <li>Qualidade</li>
            <li>Transparência</li>
            <li>Foco no cliente</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
