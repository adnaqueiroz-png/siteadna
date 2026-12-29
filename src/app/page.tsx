import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight, BookOpen, Users, School, Star,
  CheckCircle, Quote, TrendingUp, Award, Lightbulb,
  ClipboardList, Target, BarChart3,
} from 'lucide-react'
import LeadMagnetForm from '@/components/LeadMagnetForm'

export const metadata: Metadata = {
  title: 'Adna Jaqueline — Coordenadora e Mentora de Educadores',
  description:
    'Adna Jaqueline — Coordenadora Pedagógica e Mentora de Educadores com mais de 10 anos de experiência. ' +
    'Mentoria, consultoria e formação para professores e coordenadores que querem crescer com método e propósito.',
}

/* ──────────────────────────────────────────────
   HERO
────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Blobs decorativos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-500 rounded-full opacity-5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage-500 rounded-full opacity-8 blur-3xl" />
        <div className="absolute top-0 left-1/3 w-px h-full bg-white/5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Texto */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20
                            rounded-full px-5 py-2 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse-slow" />
              <span className="text-white/90 text-sm font-medium">
                Coordenadora e Mentora de Educadores
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-[64px] font-bold text-white
                           leading-tight mb-6">
              Educadores que crescem{' '}
              <span className="text-gold-400 italic">transformam</span>{' '}
              escolas.
            </h1>

            <p className="text-white/75 text-xl leading-relaxed mb-10 max-w-lg">
              Sou Adna Jaqueline — Coordenadora Pedagógica e Mentora de Educadores com mais
              de 10 anos na linha de frente da educação. Ajudo professores e coordenadores
              a crescerem com método, clareza e propósito real.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/mentoria/individual" className="btn-gold-lg">
                Conheça Meu Método
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/gratuitos" className="btn-outline-white text-lg py-4 px-10">
                Materiais Gratuitos
              </Link>
            </div>

            {/* Mini prova social */}
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/15">
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-white">500+</p>
                <p className="text-white/55 text-xs mt-0.5">Educadores</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-white">10+</p>
                <p className="text-white/55 text-xs mt-0.5">Anos</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-white">30+</p>
                <p className="text-white/55 text-xs mt-0.5">Escolas</p>
              </div>
            </div>
          </div>

          {/* Elemento visual direito */}
          <div className="hidden lg:flex justify-end">
            <div className="relative">
              {/* Moldura da foto */}
              <div className="w-[380px] h-[480px] rounded-3xl overflow-hidden
                              border border-white/20 shadow-2xl">
                <Image
                  src="/foto-adna.jpg"
                  alt="Adna Jaqueline — Coordenadora Pedagógica e Mentora de Educadores"
                  width={380}
                  height={480}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>

              {/* Card flutuante — experiência */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl p-5 shadow-2xl">
                <p className="font-serif text-3xl font-bold text-navy-900">10+</p>
                <p className="text-gray-500 text-sm">Anos de experiência</p>
              </div>

              {/* Card flutuante — impacto */}
              <div className="absolute -top-6 -right-6 bg-gold-500 rounded-2xl p-5 shadow-2xl">
                <p className="font-serif text-3xl font-bold text-white">500+</p>
                <p className="text-white/85 text-sm">Educadores impactados</p>
              </div>

              {/* Ornamento */}
              <div className="absolute top-1/2 -right-12 w-24 h-24 rounded-full
                              border-2 border-gold-500/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/25 rounded-full flex items-start
                        justify-center p-1.5">
          <div className="w-1 h-2.5 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   SOBRE (preview)
────────────────────────────────────────────── */
function AboutPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Imagem */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/adna-sobre.jpg"
                alt="Adna Jaqueline — Coordenadora Pedagógica"
                width={600}
                height={750}
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Caixa de citação sobreposta */}
            <div className="absolute -bottom-8 -right-8 bg-navy-900 text-white
                            rounded-2xl p-6 max-w-[260px] shadow-2xl">
              <Quote className="w-6 h-6 text-gold-400 mb-3" />
              <p className="text-sm leading-relaxed text-white/85 font-serif italic">
                "Uma escola muda quando as pessoas que a lideram crescem."
              </p>
            </div>
          </div>

          {/* Texto */}
          <div className="order-1 lg:order-2">
            <p className="section-tag">
              <span className="gold-line" />
              Sobre mim
            </p>
            <h2 className="section-title mb-6">
              Uma trajetória construída na linha de frente da educação.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5 text-lg">
              Há mais de 10 anos, estou dentro das escolas — como professora, como
              coordenadora, como gestora. Em cada papel, aprendi que o segredo de uma
              escola que funciona não está nos documentos nem nas planilhas.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Está nas pessoas que a lideram. Na clareza de quem coordena. No cuidado
              de quem forma. Hoje, minha missão é simples: <strong className="text-navy-900">
              ajudar você a ser o líder educacional que sua escola merece.</strong>
            </p>

            <ul className="space-y-3 mb-10">
              {[
                'Coordenadora Pedagógica com 10+ anos na Educação Básica',
                'Mentora de Educadores — professores e coordenadores em desenvolvimento',
                'Formadora com metodologia própria, construída na prática da escola real',
                'Apaixonada por tecnologia e inovação a serviço da educação',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/sobre" className="btn-outline-navy">
              Conheça minha história completa
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   SERVIÇOS
────────────────────────────────────────────── */
const services = [
  {
    icon:  BookOpen,
    color: 'bg-navy-900',
    tag:   'Para você',
    title: 'Mentoria Individual',
    desc:  'Acompanhamento personalizado 1:1 para coordenadores e gestores que querem crescer com clareza, método e suporte real — não no improviso.',
    cta:   { label: 'Saiba mais', href: '/mentoria/individual' },
  },
  {
    icon:  School,
    color: 'bg-gold-500',
    tag:   'Para sua escola',
    title: 'Consultoria para Escolas',
    desc:  'Diagnóstico, planejamento e implementação para gestões escolares que querem estrutura, cultura organizacional positiva e resultados sustentáveis.',
    cta:   { label: 'Saiba mais', href: '/consultoria' },
  },
  {
    icon:  Users,
    color: 'bg-sage-500',
    tag:   'Para sua equipe',
    title: 'Formação de Professores',
    desc:  'Formações personalizadas que respeitam a realidade da sua equipe e transformam a prática em sala — não apenas geram certificados.',
    cta:   { label: 'Saiba mais', href: '/formacao' },
  },
]

function Services() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-tag justify-center">
            <span className="gold-line" />
            Como posso ajudar
          </p>
          <h2 className="section-title mx-auto mb-4">
            Serviços pensados para quem lidera.
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Cada serviço foi desenhado a partir de desafios reais da coordenação e
            da gestão escolar. Nada genérico. Tudo com propósito.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, color, tag, title, desc, cta }) => (
            <div key={title} className="card-hover rounded-2xl overflow-hidden group">
              <div className={`${color} p-8`}>
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center
                                justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">
                  {tag}
                </p>
                <h3 className="font-serif text-xl font-bold text-white">{title}</h3>
              </div>

              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">{desc}</p>
                <Link
                  href={cta.href}
                  className="inline-flex items-center gap-2 text-navy-900 font-semibold
                             text-sm hover:gap-3 transition-all group-hover:text-gold-600"
                >
                  {cta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-gray-500 text-sm">
          Precisa de algo diferente?{' '}
          <Link href="/contato" className="text-gold-600 font-semibold hover:underline">
            Entre em contato
          </Link>{' '}
          e vamos conversar.
        </p>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   MÉTODO
────────────────────────────────────────────── */
const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Diagnóstico',
    desc: 'Entendo a fundo sua realidade: contexto, desafios, pontos fortes e oportunidades. Sem diagnóstico real, não existe solução real.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Planejamento',
    desc: 'Construímos juntos um plano de ação claro, com prioridades definidas, metas alcançáveis e ferramentas práticas para o dia a dia.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Implementação',
    desc: 'Você coloca em prática com suporte ativo. Não é só teoria — é fazer acontecer, com orientação em cada etapa.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Acompanhamento',
    desc: 'Monitoramos os resultados, ajustamos o que for necessário e celebramos cada conquista. O processo não para depois da primeira entrega.',
  },
]

function Method() {
  return (
    <section className="py-24 section-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-tag justify-center text-gold-400">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Como eu trabalho
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Um método que funciona na prática.
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Cada etapa foi construída a partir de experiências reais nas escolas.
            Não é teoria — é processo testado e aprimorado ao longo de mais de 10 anos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ number, icon: Icon, title, desc }) => (
            <div
              key={title}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-8
                         hover:bg-white/10 transition-colors group"
            >
              <p className="font-serif text-5xl font-bold text-white/10 mb-4 group-hover:text-gold-500/20 transition-colors">
                {number}
              </p>
              <div className="w-12 h-12 rounded-xl bg-gold-500/15 flex items-center
                              justify-center mb-4">
                <Icon className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-white mb-3">{title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   DEPOIMENTOS
────────────────────────────────────────────── */
const testimonials = [
  {
    name:   'Mariana Costa',
    role:   'Coordenadora Pedagógica',
    school: 'Escola Municipal de Recife',
    text:   'A mentoria com a Adna mudou completamente minha forma de liderar. Eu era uma coordenadora apagando incêndios. Hoje tenho um método, uma rotina e, pela primeira vez, tempo para o que realmente importa.',
    stars:  5,
  },
  {
    name:   'Juliana Mendes',
    role:   'Diretora Pedagógica',
    school: 'Colégio Particular — Salvador/BA',
    text:   'Contratei a Adna para uma consultoria e o impacto foi imediato. Diagnóstico preciso, plano de ação real e acompanhamento que não abandona no meio do caminho. Minha equipe se transformou.',
    stars:  5,
  },
  {
    name:   'Fernanda Lima',
    role:   'Coordenadora — Anos Iniciais',
    school: 'Escola Particular — Fortaleza/CE',
    text:   'Já fiz vários cursos de gestão. Nenhum chegou perto da profundidade e praticidade da formação com a Adna. Ela fala de dentro da escola, não de fora — e isso faz toda a diferença.',
    stars:  5,
  },
]

function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-tag justify-center">
            <span className="gold-line" />
            Resultados reais
          </p>
          <h2 className="section-title mx-auto mb-4">
            O que dizem quem transformou sua gestão.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, school, text, stars }) => (
            <div key={name} className="card-hover p-8 flex flex-col gap-6">
              <div className="flex gap-1">
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-gold-200" />
              <p className="text-gray-700 leading-relaxed text-sm flex-1 font-serif italic">
                "{text}"
              </p>
              <div className="border-t border-gray-100 pt-5">
                <p className="font-semibold text-navy-900 text-sm">{name}</p>
                <p className="text-gray-500 text-xs mt-0.5">{role}</p>
                <p className="text-gray-400 text-xs">{school}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   BLOG PREVIEW
────────────────────────────────────────────── */
const posts = [
  {
    category: 'Gestão Pedagógica',
    title:    'Como organizar a rotina da coordenação sem enlouquecer',
    excerpt:  'Um método prático com checklist semanal, priorização e ferramentas que coordenadores de alta performance usam no dia a dia.',
    href:     '/blog/organizar-rotina-coordenacao',
    time:     '8 min de leitura',
  },
  {
    category: 'Liderança Educacional',
    title:    'Como dar feedback para professores que realmente transforma',
    excerpt:  'Feedback não é crítica. Descubra como usar a metodologia certa para desenvolver sua equipe sem criar resistência.',
    href:     '/blog/feedback-para-professores',
    time:     '6 min de leitura',
  },
  {
    category: 'Tecnologia na Educação',
    title:    'IA na educação: o que coordenadores precisam saber agora',
    excerpt:  'Inteligência Artificial não vai substituir o coordenador — mas o coordenador que usa IA vai superar o que não usa. Saiba como começar.',
    href:     '/blog/ia-na-educacao-coordenadores',
    time:     '10 min de leitura',
  },
]

function BlogPreview() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-tag">
              <span className="gold-line" />
              Conteúdo que transforma
            </p>
            <h2 className="section-title">Artigos para sua gestão.</h2>
          </div>
          <Link href="/blog" className="btn-outline-navy whitespace-nowrap">
            Ver todos os artigos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map(({ category, title, excerpt, href, time }) => (
            <Link key={title} href={href} className="card-hover group block">
              {/* Thumbnail placeholder */}
              <div className="aspect-[16/9] bg-gradient-to-br from-navy-900 to-navy-800
                              rounded-t-2xl flex items-center justify-center">
                <BookOpen className="w-10 h-10 text-gold-400/50" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gold-600 text-xs font-semibold uppercase tracking-wider">
                    {category}
                  </span>
                  <span className="text-gray-400 text-xs">{time}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-3
                               group-hover:text-gold-600 transition-colors leading-snug">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                  {excerpt}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-gold-600 text-sm font-semibold">
                  Leia o artigo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   CTA FINAL
────────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className="py-28 bg-gradient-to-br from-navy-900 via-navy-950 to-sage-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-8" />
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Você já tem o propósito.{' '}
          <span className="text-gold-400 italic">Agora é hora de ter o método.</span>
        </h2>
        <p className="text-white/65 text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
          Vamos construir juntos uma gestão que transforma sua escola — e a sua carreira.
          O primeiro passo começa com uma conversa.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link href="/mentoria/individual" className="btn-gold-lg">
            Quero uma Mentoria
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/consultoria" className="btn-outline-white text-lg py-4 px-10">
            Consultoria para minha escola
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-white/40 text-sm">
          {[
            { icon: Award,      label: '10+ anos de experiência' },
            { icon: TrendingUp, label: 'Método comprovado' },
            { icon: Users,      label: '500+ educadores impactados' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-gold-500/60" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   PAGE EXPORT
────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Services />
      <Method />
      <Testimonials />
      <BlogPreview />
      <LeadMagnetForm />
      <FinalCTA />
    </>
  )
}
