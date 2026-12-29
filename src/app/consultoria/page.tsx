import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, School, BarChart3, Users, Target, TrendingUp, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Consultoria para Escolas — Gestão Educacional Estratégica',
  description:
    'Consultoria pedagógica e de gestão para escolas particulares e redes de ensino. ' +
    'Diagnóstico, plano de ação e acompanhamento para transformar sua instituição.',
}

const stages = [
  {
    number: '01',
    icon: BarChart3,
    title: 'Diagnóstico Organizacional',
    desc: 'Mapeamos a realidade da escola: gestão pedagógica, clima organizacional, processos, equipe, resultados de aprendizagem e gargalos. Sem diagnóstico real, não existe solução real.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Plano de Ação Personalizado',
    desc: 'Com base no diagnóstico, construímos um plano de ação claro, com prioridades, responsáveis, prazos e indicadores de sucesso. Nada genérico.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Implementação Acompanhada',
    desc: 'Você não fica sozinho na execução. Acompanhamos cada etapa, tiramos dúvidas, ajustamos o plano e garantimos que a mudança aconteça de verdade.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Avaliação e Consolidação',
    desc: 'Medimos os resultados alcançados, documentamos os aprendizados e construímos as bases para que a escola sustente o crescimento de forma autônoma.',
  },
]

const deliverables = [
  'Relatório diagnóstico completo da gestão pedagógica',
  'Plano de ação pedagógico documentado e priorizado',
  'Matriz de responsabilidades da equipe pedagógica',
  'Instrumentos de avaliação e acompanhamento docente',
  'Protocolo de reuniões pedagógicas eficientes',
  'Guia de feedback e desenvolvimento de professores',
  'Calendário de formação continuada alinhado às metas',
  'Encontros de acompanhamento presenciais ou online',
]

export default function ConsultoriaPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Consultoria para Escolas
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Sua escola merece uma gestão{' '}
            <span className="text-gold-400 italic">à altura do seu propósito.</span>
          </h1>
          <p className="text-white/65 text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Diagnóstico preciso, plano de ação real e acompanhamento que não abandona
            no meio do caminho. Para escolas que querem crescer com estratégia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contato?assunto=consultoria" className="btn-gold-lg">
              Quero uma proposta
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#etapas" className="btn-outline-white text-lg py-4 px-10">
              Como funciona
            </a>
          </div>
        </div>
      </section>

      {/* Para quem */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Para quem é
            </p>
            <h2 className="section-title">A consultoria foi feita para você.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: School, title: 'Diretores',    desc: 'Que querem estruturar a gestão pedagógica, fortalecer a equipe e melhorar os resultados de aprendizagem.' },
              { icon: Users,  title: 'Mantenedores', desc: 'Que precisam de diagnóstico claro e plano de ação para escolas da rede com desempenho abaixo do esperado.' },
              { icon: Award,  title: 'Coordenadores', desc: 'Que assumiram uma escola com problemas estruturais e precisam de apoio especializado para transformá-la.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 bg-cream rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-navy-900 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Etapas */}
      <section id="etapas" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Processo
            </p>
            <h2 className="section-title mb-4">Como a consultoria funciona.</h2>
            <p className="section-subtitle mx-auto text-center">
              Um processo estruturado em 4 etapas para garantir transformação real.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {stages.map(({ number, icon: Icon, title, desc }) => (
              <div key={title} className="card-hover p-8 flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-navy-900 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-gold-400" />
                  </div>
                </div>
                <div>
                  <p className="text-gold-500 text-xs font-bold uppercase tracking-wider mb-1">
                    Etapa {number}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Entregáveis */}
      <section className="py-24 section-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-tag justify-center text-gold-400">
              <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
              O que você recebe
            </p>
            <h2 className="font-serif text-4xl font-bold text-white">
              Entregáveis concretos.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {deliverables.map((d) => (
              <div key={d} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-5">
                <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span className="text-white/80 text-sm">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-title mb-5">
            Pronta para transformar sua escola?
          </h2>
          <p className="section-subtitle mx-auto text-center mb-10">
            Cada proposta é personalizada para a realidade da sua instituição.
            A conversa inicial é gratuita e sem compromisso.
          </p>
          <Link href="/contato?assunto=consultoria" className="btn-gold-lg">
            Solicitar proposta personalizada
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
