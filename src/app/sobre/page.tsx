import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle, GraduationCap, Award, Heart, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sobre — Trajetória e Propósito',
  description:
    'Conheça a trajetória de Adna Jaqueline: coordenadora pedagógica e mentora de educadores ' +
    'com mais de 10 anos de experiência na linha de frente da Educação Básica.',
}

const timeline = [
  {
    year:  'Início',
    title: 'Os primeiros anos em sala de aula',
    desc:  'Comecei como professora e aprendi que a sala de aula é onde a educação acontece — e que o professor precisa de apoio real para fazer bem o seu trabalho.',
  },
  {
    year:  'Crescimento',
    title: 'A transição para a coordenação',
    desc:  'Assumi minha primeira coordenação e descobri que liderar uma equipe é muito mais complexo do que parece de fora. Aprendi errando, com humildade e muita leitura.',
  },
  {
    year:  'Aprofundamento',
    title: 'Gestão, formação e desenvolvimento',
    desc:  'Especializei-me em gestão de pessoas, formação continuada e cultura organizacional. Entendi que a escola muda quando as pessoas que a lideram crescem.',
  },
  {
    year:  'Hoje',
    title: 'Coordenadora e Mentora de Educadores',
    desc:  'Coordenadora Pedagógica no Colégio Elo Janga e mentora de educadores, ajudo professores e coordenadores a crescerem com método, propósito e clareza — sem precisar descobrir tudo sozinhos.',
  },
]

const values = [
  { icon: Heart,         title: 'Humanidade',  desc: 'Liderar com cuidado, escuta ativa e empatia genuína. A pessoa vem antes do cargo.' },
  { icon: Award,         title: 'Excelência',  desc: 'Padrão elevado em cada entrega. Fazer bem o que faz — sempre.' },
  { icon: GraduationCap, title: 'Propósito',   desc: 'Educação como missão de vida. O trabalho tem sentido maior que o salário.' },
  { icon: Users,         title: 'Comunidade',  desc: 'Crescer junto. A melhor gestão é aquela que eleva todos ao redor.' },
]

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Sobre mim
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Uma trajetória construída na{' '}
            <span className="text-gold-400 italic">linha de frente</span>{' '}
            da educação.
          </h1>
          <p className="text-white/65 text-xl leading-relaxed max-w-2xl mx-auto">
            Mais de 10 anos dentro das escolas — como professora, coordenadora e gestora.
            Cada experiência moldou o método. Cada erro ensinou algo. Cada conquista mostrou
            que existe um caminho.
          </p>
        </div>
      </section>

      {/* Bio principal */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Foto */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/adna-sobre.jpg"
                  alt="Adna Jaqueline — Coordenadora Pedagógica"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Destaque */}
              <div className="absolute -bottom-6 -right-6 bg-navy-900 text-white
                              rounded-2xl p-6 shadow-2xl max-w-[220px]">
                <p className="font-serif text-4xl font-bold text-gold-400">10+</p>
                <p className="text-white/80 text-sm mt-1">anos transformando escolas</p>
              </div>
            </div>

            {/* Texto */}
            <div>
              <p className="section-tag">
                <span className="gold-line" />
                Minha história
              </p>
              <h2 className="section-title mb-6">
                Adna Jaqueline.
              </h2>

              <div className="space-y-5 text-gray-600 leading-relaxed text-lg">
                <p>
                  Há mais de 10 anos, trabalho na linha de frente da educação. Já fui
                  professora, já fui a coordenadora sem método, já fui a gestora que
                  aprendeu — muitas vezes da forma mais difícil — que liderar pessoas
                  é a tarefa mais complexa e, ao mesmo tempo, mais bonita de qualquer escola.
                </p>
                <p>
                  Cada erro me ensinou algo. Cada conquista me mostrou que existe um
                  caminho. E cada educador que acompanhei me lembrou por que vale a pena.
                </p>
                <p>
                  Hoje minha missão é clara: <strong className="text-navy-900">ajudar
                  você a encurtar esse caminho.</strong> Porque você não precisa descobrir
                  sozinho o que funciona. Precisa de alguém que já esteve onde você está
                  e foi além.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  'Coordenadora Pedagógica',
                  'Mentora de Educadores',
                  'Formadora de Professores',
                  'Liderança Educacional',
                  'Gestão Escolar',
                  'Inovação com IA na Educação',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Trajetória
            </p>
            <h2 className="section-title">Como cheguei até aqui.</h2>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gray-200
                            md:-translate-x-0.5" />

            <div className="space-y-12">
              {timeline.map(({ year, title, desc }, i) => (
                <div
                  key={year}
                  className={`relative flex gap-8 md:gap-0 ${
                    i % 2 === 0
                      ? 'md:flex-row'
                      : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full
                                  bg-gold-500 -translate-x-1.5 mt-1.5 z-10
                                  ring-4 ring-cream" />

                  {/* Card */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] bg-white rounded-2xl p-6 shadow-sm
                                   ${i % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <span className="text-gold-500 text-xs font-bold uppercase tracking-wider">
                      {year}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-navy-900 mt-1 mb-3">
                      {title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24 section-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center text-gold-400">
              <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
              O que me guia
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Meus valores.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-8
                                         hover:bg-white/10 transition-colors text-center">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/15 flex items-center
                                justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-3">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-title mb-5">
            Vamos trabalhar juntos?
          </h2>
          <p className="section-subtitle mx-auto mb-10 text-center">
            Se você chegou até aqui, é porque está pronto para dar o próximo passo
            na sua gestão. Vamos conversar sobre como posso te ajudar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/mentoria/individual" className="btn-gold">
              Quero uma Mentoria
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contato" className="btn-outline-navy">
              Falar com a Adna
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
