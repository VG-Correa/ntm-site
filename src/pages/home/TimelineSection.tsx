type Step = { title: string; desc: string }

type TimelineSectionProps = {
	steps: Step[]
	activeIndex: number | null
	onActive: (index: number | null) => void
}

export default function TimelineSection({ steps, activeIndex, onActive }: TimelineSectionProps) {
	return (
		<section aria-labelledby="how-title" className="py-24 bg-gradient-to-br from-brand-800 to-brand-900 relative">
			{/* Padrão de fundo */}
			<div className="absolute inset-0 bg-hero-pattern opacity-5" />

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				<div className="text-center mb-16">
					<h2 id="how-title" className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100">
						Como é a aula?
					</h2>
					<p className="text-xl text-brand-100 max-w-2xl mx-auto">
						Metodologia desenvolvida para o melhor aprendizado
					</p>
				</div>

				<div className="grid gap-6 sm:grid-cols-3">
					{steps.map((step, i) => (
						<div
							key={step.title}
							onMouseEnter={() => onActive(i)}
							onMouseLeave={() => onActive(null)}
							onFocus={() => onActive(i)}
							onBlur={() => onActive(null)}
							tabIndex={0}
							className="group h-[200px] p-6 rounded-xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm"
						>
							<div className="h-full flex flex-col">
								<div className="flex items-center gap-4 mb-4">
									<span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-fire-500 to-brand-500 text-white font-bold shadow-glow">
										{i + 1}
									</span>
									<h3 className="font-semibold text-white text-lg">{step.title}</h3>
								</div>
								<p className="text-brand-100 text-sm leading-relaxed">
									{step.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}


