import { forwardRef } from 'react'
import Button from '../../components/ui/Button'

type HeroSectionProps = {
  onOpenEnroll: () => void
}

const HeroSection = forwardRef<HTMLButtonElement, HeroSectionProps>(
  ({ onOpenEnroll }, ref) => (
    <section
      aria-labelledby="hero-title"
      className="relative isolate min-h-[90vh] flex items-center"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1600&q=60)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay com gradiente mais dramático */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/70 to-brand-900/30" />

      {/* Content */}
      <div className="relative container mx-auto px-6 py-20 sm:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-float">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-fire-500 text-white mb-6 shadow-glow">
              🔥 Matrículas Abertas 2026
            </span>
          </div>

          <h1
            id="hero-title"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-100"
          >
            Aprender é uma aventura — venha ser um Bombeiro Mirim!
          </h1>

          <p className="text-lg sm:text-xl text-brand-100 leading-relaxed mb-10 max-w-2xl mx-auto">
            Aulas presenciais para crianças de 6 a 13 anos que ensinam
            <span className="font-semibold text-fire-500"> segurança, cidadania </span>
            e <span className="font-semibold text-fire-500">trabalho em equipe</span> —
            tudo com atividades práticas e divertidas.
          </p>

          {/* CTAs com design mais moderno */}
          <div className="flex flex-col items-center gap-6 mb-12">
            <Button
              variant="primary"
              ref={ref}
              onClick={onOpenEnroll}
              className="group relative px-8 py-4 text-lg font-semibold rounded-full bg-fire-500 hover:bg-fire-600 shadow-glow hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 animate-pulse-cta"
            >
              <span className="relative z-10">Quero me inscrever</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500/20 to-fire-500/20 blur-lg transform group-hover:scale-110 transition-transform duration-200" />
            </Button>

            <p className="text-sm text-brand-100/80">
              🔒 Vagas limitadas · Ambiente seguro · Equipe certificada
            </p>
          </div>

          {/* Cards flutuantes com ícones */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
            <div className="bg-brand-800/30 backdrop-blur-sm p-4 rounded-xl border border-brand-700/20 transform hover:-translate-y-1 transition-all duration-200">
              <span className="text-2xl mb-2 block">🏆</span>
              <p className="text-sm text-brand-100">Certificado ao final do curso</p>
            </div>
            <div className="bg-brand-800/30 backdrop-blur-sm p-4 rounded-xl border border-brand-700/20 transform hover:-translate-y-1 transition-all duration-200">
              <span className="text-2xl mb-2 block">👥</span>
              <p className="text-sm text-brand-100">Turmas reduzidas</p>
            </div>
            <div className="bg-brand-800/30 backdrop-blur-sm p-4 rounded-xl border border-brand-700/20 transform hover:-translate-y-1 transition-all duration-200 sm:col-span-1 col-span-2">
              <span className="text-2xl mb-2 block">🎯</span>
              <p className="text-sm text-brand-100">Atividades práticas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
)

HeroSection.displayName = 'HeroSection'
export default HeroSection
