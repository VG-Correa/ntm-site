import { useState } from 'react'

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
	const [open, setOpen] = useState(false)
	const id = `acc-${title.replace(/\s+/g, '-').toLowerCase()}`
	return (
		<div className="border-b border-gray-200/10 last:border-0">
			<button
				aria-expanded={open}
				aria-controls={id}
				onClick={() => setOpen((s) => !s)}
				className="w-full text-left py-6 bg-transparent group focus:outline-none"
			>
				<div className="flex items-center justify-between">
					<span className="font-medium text-lg text-gray-900">{title}</span>
					<span 
						aria-hidden 
						className={`w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-transform duration-200 ${
							open ? 'rotate-180 bg-gray-200' : ''
						}`}
					>
						<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
						</svg>
					</span>
				</div>
			</button>
			<div 
				id={id} 
				role="region" 
				aria-hidden={!open} 
				className={`overflow-hidden transition-all duration-200 ${
					open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
				}`}
			>
				<div className="pb-6 text-gray-600">{children}</div>
			</div>
		</div>
	)
}

export default function FAQSection() {
	return (
		<section aria-labelledby="faq-title" className="py-24 bg-white relative">
			<div className="container mx-auto px-4 max-w-3xl">
				<div className="text-center mb-16">
					<span className="inline-block text-sm font-semibold text-fire-500 mb-2">TIRE SUAS DÚVIDAS</span>
					<h2 
						id="faq-title" 
						className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900"
					>
						Perguntas Frequentes
					</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto">
						Encontre respostas para as principais dúvidas sobre o curso
					</p>
				</div>

				<div className="bg-white rounded-2xl shadow-xl">
					<div className="p-6 sm:p-8">
						<Accordion title="Qual a idade ideal para começar?">
							O curso é ideal para crianças de 6 a 13 anos. Nossas atividades são 
							adaptadas para cada faixa etária, garantindo que todos possam participar 
							e aprender de forma segura e divertida.
						</Accordion>
						<Accordion title="Como faço a matrícula?">
							Clique no botão "Quero me inscrever" em nossa página, preencha o 
							formulário com os dados solicitados e aguarde nosso contato para 
							confirmação da vaga. O processo é rápido e simples!
						</Accordion>
						<Accordion title="Há transporte incluso?">
							Não oferecemos transporte. As informações sobre como chegar e 
							estacionamento são tratadas diretamente com os responsáveis 
							após a matrícula.
						</Accordion>
						<Accordion title="Quais materiais são necessários?">
							Todo o material didático e equipamentos de segurança são fornecidos 
							pela escola. Enviaremos uma lista com itens pessoais necessários 
							após a matrícula.
						</Accordion>
					</div>
				</div>
			</div>
		</section>
	)
}


