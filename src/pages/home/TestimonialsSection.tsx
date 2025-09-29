type TestimonialsSectionProps = {
	items: { text: string; author: string }[]
	activeIndex: number
	onPrev: () => void
	onNext: () => void
	onSet: (i: number) => void
}

export default function TestimonialsSection({ items, activeIndex, onPrev, onNext, onSet }: TestimonialsSectionProps) {
	return (
		<section aria-labelledby="testimonials-title" className="py-24 bg-gradient-to-br from-brand-800 to-brand-900 relative">
			{/* Padrão de fundo */}
			<div className="absolute inset-0 bg-hero-pattern opacity-5" />

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				<div className="text-center mb-16">
					<h2 id="testimonials-title" className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100">
						O que os responsáveis dizem
					</h2>
					<p className="text-xl text-brand-100 max-w-2xl mx-auto">
						A opinião de quem já faz parte da nossa família
					</p>
				</div>

				<div className="max-w-3xl mx-auto">
					<div className="relative p-8 rounded-2xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm">
						{/* Aspas decorativas */}
						<div className="absolute top-4 left-4 text-6xl text-fire-500/20">"</div>
						
						<div className="relative">
							<blockquote className="text-xl text-brand-100 text-center mb-6 min-h-[100px]">
								{items[activeIndex].text}
							</blockquote>
							
							<div className="flex flex-col items-center gap-2">
								<div className="h-[2px] w-12 bg-fire-500/30 mb-4" />
								<div className="font-medium text-white">{items[activeIndex].author}</div>
							</div>

							<div className="mt-8 flex items-center justify-between gap-4">
								<button
									className="p-3 rounded-full border border-brand-700/30 text-brand-100 hover:text-white hover:border-fire-500/50 focus:outline-none focus:ring-2 focus:ring-fire-500/50 transition-colors"
									aria-label="Depoimento anterior"
									onClick={onPrev}
								>
									<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
									</svg>
								</button>

								<div className="flex gap-2">
									{items.map((_, i) => (
										<button
											key={i}
											aria-label={`Ir para depoimento ${i + 1}`}
											onClick={() => onSet(i)}
											className={`w-3 h-3 rounded-full transition-colors ${
												i === activeIndex 
													? 'bg-fire-500' 
													: 'bg-brand-700/30 hover:bg-brand-700/50'
											}`}
										/>
									))}
								</div>

								<button
									className="p-3 rounded-full border border-brand-700/30 text-brand-100 hover:text-white hover:border-fire-500/50 focus:outline-none focus:ring-2 focus:ring-fire-500/50 transition-colors"
									aria-label="Próximo depoimento"
									onClick={onNext}
								>
									<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
									</svg>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}


