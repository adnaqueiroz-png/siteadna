'use client'

import { useState } from 'react'
import { Download, FileText, LayoutGrid, ClipboardList, Calendar, Users, Lock, MessageCircle } from 'lucide-react'
import LeadMagnetForm from '@/components/LeadMagnetForm'
import DownloadModal from '@/components/DownloadModal'

const WA = 'https://wa.me/5581999937711?text=Ol%C3%A1%2C+Adna!+Vim+pelo+site+e+quero+saber+mais+sobre+a+mentoria+individual.'

const materials = [
  {
    icon:  ClipboardList,
    tag:   'Gratuito',
    title: 'Checklist do Início do Ano Letivo',
    desc:  '50 ações organizadas por área para você começar o ano letivo sem esquecer nada: equipe, currículo, famílias, documentação e mais.',
    free:  true,
    file:  '/downloads/checklist-inicio-ano-letivo.pdf',
  },
  {
    icon:  FileText,
    tag:   'Exclusivo Mentoria',
    title: 'Guia da Coordenação Pedagógica Organizada',
    desc:  'Método das 3 camadas, checklist semanal, diário de bordo e ferramentas para organizar sua rotina de vez.',
    free:  false,
    file:  '',
  },
  {
    icon:  LayoutGrid,
    tag:   'Exclusivo Mentoria',
    title: 'Kit do Coordenador Pedagógico',
    desc:  'Checklist semanal, modelo de feedback 3C, plano de ação, ata de reunião e ficha de acompanhamento docente.',
    free:  false,
    file:  '',
  },
  {
    icon:  Calendar,
    tag:   'Exclusivo Mentoria',
    title: 'Planner do Coordenador Pedagógico',
    desc:  'Planejamento mensal, semanal e diário criado especificamente para a rotina da coordenação.',
    free:  false,
    file:  '',
  },
  {
    icon:  Users,
    tag:   'Exclusivo Mentoria',
    title: 'Guia de Feedback para Professores',
    desc:  'Método 3C, frases prontas e os 5 erros mais comuns — para desenvolver professores sem criar resistência.',
    free:  false,
    file:  '',
  },
  {
    icon:  FileText,
    tag:   'Exclusivo Mentoria',
    title: 'Mini-curso: Organize sua Coordenação em 5 Dias',
    desc:  'Uma ação por dia para transformar sua rotina — com reflexão guiada e espaço de registro.',
    free:  false,
    file:  '',
  },
]

export default function GratuitosPage() {
  const [selected, setSelected] = useState<typeof materials[0] | null>(null)

  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Materiais pedagógicos
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Ferramentas que{' '}
            <span className="text-gold-400 italic">transformam</span>{' '}
            sua gestão.
          </h1>
          <p className="text-white/65 text-xl leading-relaxed">
            1 material gratuito para você começar agora. 5 materiais exclusivos
            entregues ao longo da mentoria individual.
          </p>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materials.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.title}
                  className={`relative p-8 rounded-2xl transition-all duration-300 ${
                    m.free
                      ? 'bg-white shadow-md hover:shadow-xl hover:-translate-y-1'
                      : 'bg-white/60 border-2 border-dashed border-gray-200'
                  }`}
                >
                  <span className={`absolute top-5 right-5 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full flex items-center gap-1 ${
                    m.free ? 'bg-sage-500 text-white' : 'bg-navy-900 text-white'
                  }`}>
                    {!m.free && <Lock className="w-3 h-3" />}
                    {m.free ? 'Gratuito' : 'Mentoria'}
                  </span>

                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      m.free ? 'bg-navy-900' : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-6 h-6 ${m.free ? 'text-gold-400' : 'text-gray-400'}`} />
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      m.free ? 'text-gold-600' : 'text-gray-400'
                    }`}>
                      {m.tag}
                    </span>
                  </div>

                  <h3 className={`font-serif text-xl font-semibold mb-3 leading-snug ${
                    m.free ? 'text-navy-900' : 'text-gray-400'
                  }`}>
                    {m.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-6 ${
                    m.free ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {m.desc}
                  </p>

                  {m.free ? (
                    <button
                      onClick={() => setSelected(m)}
                      className="flex items-center gap-2 text-gold-600 font-semibold text-sm
                                 hover:text-gold-700 transition-colors group"
                    >
                      <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                      Baixar grátis
                    </button>
                  ) : (
                    <a
                      href={WA}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-navy-900 font-semibold text-sm
                                 hover:text-gold-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Quero acesso completo
                    </a>
                  )}
                </div>
              )
            })}
          </div>

          {/* Banner CTA */}
          <div className="mt-16 bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-10
                          flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gold-400 text-sm font-bold uppercase tracking-widest mb-2">
                Quer todos os 6 materiais?
              </p>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Eles fazem parte da mentoria individual.
              </h3>
              <p className="text-white/60 text-sm max-w-md">
                Na mentoria, você recebe todos os materiais + sessões 1:1 + suporte
                contínuo + plano de ação personalizado. Comece com uma conversa de 30 minutos.
              </p>
            </div>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-lg whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com a Adna
            </a>
          </div>
        </div>
      </section>

      <LeadMagnetForm />

      <DownloadModal
        material={selected}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
