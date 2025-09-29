// Nome do arquivo: Home.tsx
// Caminho: /src/pages/Home.tsx
// O que o código faz: Página inicial completa do NTM com hero, sobre, curso, cronograma, instrutor, depoimentos, FAQ e formulário de inscrição em modal (client-side)
// Dependências externas: react, ../components/ui/Button, ../components/ui/Modal, ../components/ui/Input, ../components/ui/Avatar

import React, { useEffect, useRef, useState } from 'react'
import HeroSection from './home/HeroSection'
import WhoWeAreSection from './home/WhoWeAreSection'
import CourseSection from './home/CourseSection'
import TimelineSection from './home/TimelineSection'
import InstructorSection from './home/InstructorSection'
import TestimonialsSection from './home/TestimonialsSection'
import FAQSection from './home/FAQSection'
import FinalCTASection from './home/FinalCTASection'
import EnrollModal from './home/EnrollModal'
import InstructorModal from './home/InstructorModal'
import ConfirmationModal from './home/ConfirmationModal'

const COURSE_PRICE = 'R$200 / mês'

export default function Home() {
  // Modal de inscrição
  const [openEnroll, setOpenEnroll] = useState(false)
  const openButtonRef = useRef<HTMLButtonElement | null>(null)
  const firstFieldRef = useRef<HTMLInputElement | null>(null)

  const openEnrollModal = () => setOpenEnroll(true)
  const closeEnrollModal = () => setOpenEnroll(false)

  useEffect(() => {
    if (openEnroll) {
      // foco inicial no primeiro campo
      setTimeout(() => firstFieldRef.current?.focus(), 50)
    } else {
      // retorna foco ao botão que abriu
      openButtonRef.current?.focus()
    }
  }, [openEnroll])

  // Form state
  const [form, setForm] = useState({
    studentName: '',
    birthDate: '',
    guardianName: '',
    phone: '',
    email: '',
    acceptTerms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showConfirmation, setShowConfirmation] = useState(false)

  function calculateAge(birth: string) {
    if (!birth) return null
    const bd = new Date(birth)
    const now = new Date()
    let age = now.getFullYear() - bd.getFullYear()
    const m = now.getMonth() - bd.getMonth()
    if (m < 0 || (m === 0 && now.getDate() < bd.getDate())) age--
    return age
  }

  function validate() {
    const e: Record<string, string> = {}
    if (!form.studentName.trim()) e.studentName = 'Preencha este campo.'
    if (!form.birthDate) e.birthDate = 'Preencha este campo.'
    else {
      const age = calculateAge(form.birthDate)
      if (age === null || age < 6 || age > 13) e.birthDate = 'Idade fora da faixa permitida (6–13 anos).'
    }
    if (!form.guardianName.trim()) e.guardianName = 'Preencha este campo.'
    if (!form.phone.trim()) e.phone = 'Preencha este campo.'
    else if (!/^\(?\d{2,3}\)?\s?\d{4,5}-?\d{4}$/.test(form.phone.replace(/\s+/g, ''))) e.phone = 'Digite um telefone válido.'
    if (!form.acceptTerms) e.acceptTerms = 'Você precisa aceitar os termos.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    // apresentação de envio: exibir modal de confirmação
    setShowConfirmation(true)
    setOpenEnroll(false)
  }

  // Testimonials carousel
  const testimonials = [
    { text: 'Meu filho ganhou confiança e aprendeu a cuidar dos outros. Recomendo 100%.', author: 'Mariana, mãe' },
    { text: 'Atividades seguras e muito bem planejadas — vi evolução no comportamento.', author: 'Carlos, pai' },
    { text: 'Equipe atenciosa e ambiente muito acolhedor.', author: 'Fernanda, mãe' },
  ]
  const [tIndex, setTIndex] = useState(0)
  const [tPaused] = useState(false)

  useEffect(() => {
    if (tPaused) return
    const id = setInterval(() => setTIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [tPaused, testimonials.length])

  // Timeline interactive
  const timeline = [
    { title: 'Boas-vindas e Hino Nacional', desc: 'Acolhimento, registro e orientação inicial.' },
    { title: 'Instrução teórica e Atividade prática', desc: 'Conteúdo e atividades práticas com supervisão.' },
    { title: 'Roda de conversa e devolutiva', desc: 'Feedback e comunicação sobre o aprendizado.' },
  ]
  const [activeStep, setActiveStep] = useState<number | null>(null)

  // Instructor
  const instructor = {
    name: 'Rafael Silva',
    role: 'Instrutor-chefe - Segurança e Primeiros Socorros',
    bio: 'Profissional com formação em segurança pública e curso de primeiros socorros. Experiência com crianças e educação em campo. Certificações atualizadas.',
    photo: '',
  }
  const [openInstructor, setOpenInstructor] = useState(false)

  return (
    <main className="bg-gradient-to-b from-brand-900 to-brand-800 min-h-screen text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        <div className="relative z-10">
          <HeroSection onOpenEnroll={openEnrollModal} ref={openButtonRef} />
          <WhoWeAreSection />
          <CourseSection onOpenEnroll={openEnrollModal} price={COURSE_PRICE} />
          <TimelineSection steps={timeline} activeIndex={activeStep} onActive={setActiveStep} />
          <InstructorSection instructor={instructor} onOpenBio={() => setOpenInstructor(true)} />
          <TestimonialsSection
            items={testimonials}
            activeIndex={tIndex}
            onPrev={() => setTIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            onNext={() => setTIndex((i) => (i + 1) % testimonials.length)}
            onSet={(i) => setTIndex(i)}
          />
          <FAQSection />
          <FinalCTASection onOpenEnroll={openEnrollModal} />
        </div>
      </div>

      {/* Modais */}
      <EnrollModal
        open={openEnroll}
        onClose={closeEnrollModal}
        form={form}
        errors={errors}
        firstFieldRef={firstFieldRef}
        onChange={(patch) => setForm((s) => ({ ...s, ...patch }))}
        onSubmit={handleSubmit}
      />
      <InstructorModal 
        open={openInstructor} 
        onClose={() => setOpenInstructor(false)} 
        instructor={instructor} 
      />
      <ConfirmationModal 
        open={showConfirmation} 
        onClose={() => setShowConfirmation(false)} 
      />
    </main>
  )
}