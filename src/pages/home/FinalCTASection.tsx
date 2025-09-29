import Button from '../../components/ui/Button'

type FinalCTASectionProps = {
	onOpenEnroll: () => void
}

export default function FinalCTASection({ onOpenEnroll }: FinalCTASectionProps) {
	return (
		<footer className="pt-24 pb-12 bg-gradient-to-br from-brand-900 to-brand-800 relative">
			{/* Padrão de fundo */}
			<div className="absolute inset-0 bg-hero-pattern opacity-5" />

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				{/* CTA Principal */}
				<div className="text-center mb-20">
					<h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100">
						Pronto para começar?
					</h2>
					<p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
						Faça parte desta jornada de aprendizado e desenvolvimento
					</p>
					<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
						<Button
							variant="primary"
							onClick={onOpenEnroll}
							className="group relative px-8 py-4 text-lg font-semibold rounded-full bg-fire-500 hover:bg-fire-600 shadow-glow hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
						>
							<span className="relative z-10">Inscrever meu filho</span>
							<span className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500/20 to-fire-500/20 blur-lg transform group-hover:scale-110 transition-transform duration-200" />
						</Button>
					</div>
				</div>

				{/* Informações de Contato e Footer */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-t border-brand-700/30">
					{/* Coluna 1: Contato */}
					<div>
						<h3 className="font-semibold text-white mb-4">Contato</h3>
						<ul className="space-y-3 text-brand-100">
							<li className="flex items-center gap-2">
								<span>📍</span>
								<span>Rua Exemplo, 123 — Centro<br/>Brasília, DF - CEP 70000-000</span>
							</li>
							<li className="flex items-center gap-2">
								<span>📱</span>
								<span>(61) 99999-9999</span>
							</li>
							<li className="flex items-center gap-2">
								<span>✉️</span>
								<a href="mailto:contato@ntm.org.br" className="hover:text-fire-500 transition-colors">
									contato@ntm.org.br
								</a>
							</li>
						</ul>
					</div>

					{/* Coluna 2: Links Rápidos */}
					<div>
						<h3 className="font-semibold text-white mb-4">Links Rápidos</h3>
						<ul className="space-y-2 text-brand-100">
							<li>
								<a href="#course" className="hover:text-fire-500 transition-colors">Curso</a>
							</li>
							<li>
								<a href="#instructor" className="hover:text-fire-500 transition-colors">Instrutores</a>
							</li>
							<li>
								<a href="#faq" className="hover:text-fire-500 transition-colors">FAQ</a>
							</li>
						</ul>
					</div>

					{/* Coluna 3: Informações Legais */}
					<div>
						<h3 className="font-semibold text-white mb-4">Informações Legais</h3>
						<ul className="space-y-2 text-brand-100 text-sm">
							<li>CNPJ: 00.000.000/0001-00</li>
							<li>Registro Municipal: 123456</li>
							<li>Autorização CBMDF: ABC123</li>
						</ul>
					</div>
				</div>

				{/* Copyright */}
				<div className="mt-12 pt-6 border-t border-brand-700/30 text-center text-sm text-brand-100">
					<p>© {new Date().getFullYear()} NTM - Núcleo de Treinamento Mirim. Todos os direitos reservados.</p>
				</div>
			</div>
		</footer>
	)
}


