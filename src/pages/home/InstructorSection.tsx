import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'

type Instructor = {
	name: string
	role: string
	bio: string
	photo: string
}

type InstructorSectionProps = {
	instructor: Instructor
	onOpenBio: () => void
}

export default function InstructorSection({ instructor, onOpenBio }: InstructorSectionProps) {
	return (
		<section aria-labelledby="instructor-title" className="py-24 bg-gradient-to-br from-brand-900 to-brand-800 relative">
			{/* Padrão de fundo */}
			<div className="absolute inset-0 bg-hero-pattern opacity-5" />

			<div className="container mx-auto px-4 max-w-5xl relative z-10">
				<div className="text-center mb-16">
					<h2 id="instructor-title" className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100">
						Nossos Instrutores
					</h2>
					<p className="text-xl text-brand-100 max-w-2xl mx-auto">
						Profissionais certificados em segurança e primeiros socorros
					</p>
				</div>

				<div className="max-w-2xl mx-auto">
					<div className="p-8 rounded-2xl bg-gradient-to-br from-brand-800/50 to-brand-900/50 border border-brand-700/30 backdrop-blur-sm shadow-glow">
						<div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
							<div className="flex-shrink-0">
								<Avatar 
									size="lg" 
									src={instructor.photo || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&h=200&q=80'} 
									alt={`Foto do instrutor ${instructor.name}`}
									className="ring-4 ring-fire-500/20 shadow-glow"
								/>
							</div>
							<div className="flex-1">
								<h3 className="text-2xl font-bold text-white mb-2">{instructor.name}</h3>
								<p className="text-brand-100 mb-4">{instructor.role}</p>
								
								<div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-6">
									<span className="px-3 py-1 rounded-full text-sm bg-fire-500/10 text-fire-500 border border-fire-500/20">
										Certificado CBMDF
									</span>
									<span className="px-3 py-1 rounded-full text-sm bg-fire-500/10 text-fire-500 border border-fire-500/20">
										Primeiros Socorros
									</span>
								</div>

								<Button 
									variant="ghost" 
									onClick={onOpenBio}
									className="group relative px-6 py-2 rounded-full border border-brand-100/20 text-brand-100 hover:text-white hover:border-fire-500/50 transition-colors"
								>
									Ver biografia e certificações
									<span className="absolute inset-0 rounded-full bg-gradient-to-r from-fire-500/0 to-fire-500/0 group-hover:from-fire-500/10 group-hover:to-fire-500/20 transition-all duration-300" />
								</Button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}


