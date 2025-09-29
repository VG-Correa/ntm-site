
export default function WhoWeAreSection() {
	return (
		<section aria-labelledby="who-title" className="py-24 bg-gradient-to-b from-brand-800 to-brand-900 relative overflow-hidden">
			{/* Padrão de fundo sutil */}
			<div className="absolute inset-0 bg-hero-pattern opacity-5"></div>

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				<div className="text-center mb-16">
					<h2 id="who-title" className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-fire-500 to-brand-500">
						Quem somos
					</h2>
					<p className="text-lg text-brand-100 mb-8 max-w-3xl mx-auto leading-relaxed">
						O NTM é um espaço de <span className="text-fire-500 font-medium">aprendizado prático</span> para crianças. 
						Nosso objetivo é ensinar noções de segurança, responsabilidade e trabalho em equipe 
						por meio de atividades vivenciais e dinâmicas educativas.
					</p>
				</div>

				<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					<article className="group p-6 rounded-xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm hover:backdrop-blur-lg transition-all duration-300 hover:shadow-glow hover:-translate-y-1" role="button" tabIndex={0} aria-labelledby="m1">
						<div className="bg-gradient-to-br from-fire-500 to-brand-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-glow">
							<span className="text-2xl">🎯</span>
						</div>
						<h3 id="m1" className="text-xl font-semibold mb-3 text-white group-hover:text-fire-500 transition-colors">Missão</h3>
						<p className="text-brand-100">Formar crianças seguras, responsáveis e colaborativas.</p>
					</article>
					<article className="group p-6 rounded-xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm hover:backdrop-blur-lg transition-all duration-300 hover:shadow-glow hover:-translate-y-1" role="button" tabIndex={0} aria-labelledby="m2">
						<div className="bg-gradient-to-br from-fire-500 to-brand-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-glow">
							<span className="text-2xl">🔭</span>
						</div>
						<h3 id="m2" className="text-xl font-semibold mb-3 text-white group-hover:text-fire-500 transition-colors">Visão</h3>
						<p className="text-brand-100">Ser referência em educação prática para infância na nossa região.</p>
					</article>
					<article className="group p-6 rounded-xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm hover:backdrop-blur-lg transition-all duration-300 hover:shadow-glow hover:-translate-y-1" role="button" tabIndex={0} aria-labelledby="m3">
						<div className="bg-gradient-to-br from-fire-500 to-brand-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-glow">
							<span className="text-2xl">⭐</span>
						</div>
						<h3 id="m3" className="text-xl font-semibold mb-3 text-white group-hover:text-fire-500 transition-colors">Valores</h3>
						<p className="text-brand-100">Segurança · Respeito · Comunidade · Aprender Brincando</p>
					</article>
				</div>
			</div>
		</section>
	)
}


