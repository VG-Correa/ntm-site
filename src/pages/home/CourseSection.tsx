import Button from '../../components/ui/Button'

type CourseSectionProps = {
	onOpenEnroll: () => void
	price: string
}

export default function CourseSection({ onOpenEnroll, price }: CourseSectionProps) {
	return (
		<section id="course" aria-labelledby="course-title" className="py-24 bg-gradient-to-br from-brand-900 to-brand-800 relative">
      {/* Padrão de fundo */}
      <div className="absolute inset-0 bg-hero-pattern opacity-5" />

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				<div className="text-center mb-12">
					<h2 id="course-title" className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100">
						Curso Bombeiro Mirim
					</h2>
					<p className="text-xl text-brand-100 max-w-2xl mx-auto">
						Formando jovens <span className="text-fire-500 font-medium">heróis</span> com responsabilidade e diversão
					</p>
				</div>

				<div className="relative bg-brand-800/40 backdrop-blur-sm rounded-2xl border border-brand-700/30 overflow-hidden">
					{/* Imagem de fundo com overlay */}
					<div className="absolute inset-0 opacity-10">
						<img
							src="https://images.unsplash.com/photo-1582719478189-4d05b6b7b6ba?auto=format&fit=crop&w=1600&q=60"
							alt=""
							className="w-full h-full object-cover"
						/>
					</div>

					{/* Conteúdo do card */}
					<div className="relative z-10 p-8 flex flex-col lg:flex-row gap-8">
						{/* Coluna da imagem */}
						<div className="lg:w-1/3">
							<div className="relative group">
								<img
									src="https://images.unsplash.com/photo-1582719478189-4d05b6b7b6ba?auto=format&fit=crop&w=800&q=60"
									alt="Crianças em atividade prática do curso Bombeiro Mirim no NTM."
									loading="lazy"
									className="w-full aspect-video object-cover rounded-xl shadow-lg transform group-hover:scale-[1.02] transition-transform duration-300"
								/>
								<div className="absolute top-4 right-4">
									<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-fire-500 text-white shadow-glow animate-pulse">
										Vagas Limitadas
									</span>
								</div>
							</div>
						</div>

						{/* Coluna do conteúdo */}
						<div className="lg:w-2/3 flex flex-col justify-between">
							<div>
								<p className="text-lg text-brand-100 mb-6 leading-relaxed">
									O curso <span className="text-fire-500 font-medium">Bombeiro Mirim</span> ensina conceitos 
									essenciais de prevenção, primeiros socorros e trabalho em equipe de maneira lúdica. 
									Através de atividades práticas e jogos educativos, garantimos um aprendizado ativo e seguro.
								</p>

								<div className="grid sm:grid-cols-2 gap-6">
									<div className="space-y-4">
										<h3 className="font-medium text-white mb-2">Informações do Curso</h3>
										<ul className="space-y-3 text-brand-100">
											<li className="flex items-center">
												<span className="mr-2">👶</span>
												Faixa etária: 6 a 13 anos
											</li>
											<li className="flex items-center">
												<span className="mr-2">⏰</span>
												2h30 por aula, aos sábados
											</li>
										</ul>
									</div>

									<div className="space-y-4">
										<h3 className="font-medium text-white mb-2">Detalhes da Turma</h3>
										<ul className="space-y-3 text-brand-100">
											<li className="flex items-center">
												<span className="mr-2">👥</span>
												Máximo 20 alunos por turma
											</li>
											<li className="flex items-center">
												<span className="mr-2">💰</span>
												Investimento: {price}
											</li>
										</ul>
									</div>
								</div>
							</div>

							<div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
								<div className="flex items-center gap-4">
									<Button
										variant="primary"
										onClick={onOpenEnroll}
										className="w-full sm:w-auto relative px-8 py-4 text-lg font-semibold rounded-full bg-fire-500 hover:bg-fire-600 shadow-glow"
									>
										<span className="relative z-10">Inscrever meu filho</span>
									</Button>
									<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-fire-600 text-white">
										<span className="mr-1">🎯</span> Vagas limitadas
									</span>
								</div>
								<p className="text-sm text-brand-100">
									Início imediato após confirmação da matrícula
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}


