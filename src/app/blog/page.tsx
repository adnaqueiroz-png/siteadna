import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Gestão Pedagógica e Liderança Educacional',
  description:
    'Artigos práticos e aprofundados sobre gestão pedagógica, liderança educacional e formação ' +
    'de professores. Conteúdo que transforma sua prática como coordenador.',
}

const categories = [
  'Todos',
  'Gestão Pedagógica',
  'Liderança Educacional',
  'Formação de Professores',
  'Planejamento Escolar',
  'Tecnologia na Educação',
  'Educação Infantil',
  'Anos Iniciais',
]

const posts = [
  {
    category:  'Gestão Pedagógica',
    title:     'Como organizar a rotina da coordenação pedagógica sem enlouquecer',
    excerpt:   'Um método prático com checklist semanal, priorização e as ferramentas que coordenadores de alta performance usam no dia a dia. Pare de apagar incêndios e comece a liderar de verdade.',
    href:      '/blog/organizar-rotina-coordenacao',
    time:      '8 min',
    featured:  true,
  },
  {
    category:  'Liderança Educacional',
    title:     'Como dar feedback para professores que realmente transforma a prática',
    excerpt:   'Feedback não é crítica, não é elogio genérico. É uma ferramenta de desenvolvimento. Descubra como usar a metodologia certa para crescer sua equipe sem criar resistência.',
    href:      '/blog/feedback-para-professores',
    time:      '6 min',
    featured:  false,
  },
  {
    category:  'Tecnologia na Educação',
    title:     'IA na educação: o que coordenadores precisam saber agora',
    excerpt:   'Inteligência Artificial não vai substituir o coordenador — mas o coordenador que usa IA vai superar o que não usa. Saiba como começar hoje mesmo.',
    href:      '/blog/ia-na-educacao-coordenadores',
    time:      '10 min',
    featured:  false,
  },
  {
    category:  'Formação de Professores',
    title:     'Como planejar uma formação continuada que os professores realmente querem participar',
    excerpt:   'Cansou de formações que ninguém aplica? Existe um método para criar formações que transformam a prática em sala — não apenas geram certificados.',
    href:      '/blog/formacao-continuada-professores',
    time:      '7 min',
    featured:  false,
  },
  {
    category:  'Planejamento Escolar',
    title:     'Como construir um calendário pedagógico que orienta o ano inteiro',
    excerpt:   'Um calendário pedagógico bem construído é o mapa da sua escola. Saiba como criar um que seja estratégico, flexível e que toda a equipe realmente use.',
    href:      '/blog/calendario-pedagogico',
    time:      '9 min',
    featured:  false,
  },
  {
    category:  'Educação Infantil',
    title:     'Rotina na Educação Infantil: como estruturar com intencionalidade pedagógica',
    excerpt:   'A rotina não é engessamento — é segurança. Aprenda a estruturar a rotina da Educação Infantil de forma que cada momento seja intencionalmente pedagógico.',
    href:      '/blog/rotina-educacao-infantil',
    time:      '8 min',
    featured:  false,
  },
]

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Blog
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Conteúdo que{' '}
            <span className="text-gold-400 italic">transforma</span>{' '}
            sua gestão.
          </h1>
          <p className="text-white/65 text-xl leading-relaxed max-w-2xl mx-auto">
            Artigos práticos e com profundidade sobre gestão pedagógica, liderança
            educacional e formação de professores. Sem superficialidade.
          </p>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filtros por categoria */}
          <div className="flex flex-wrap gap-3 mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === 'Todos'
                    ? 'bg-navy-900 text-white'
                    : 'bg-white text-gray-600 hover:bg-navy-900 hover:text-white border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Artigo em destaque */}
          <Link href={featured.href} className="group block mb-14">
            <div className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-lg
                            hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 aspect-[16/9]
                              lg:aspect-auto flex items-center justify-center min-h-[280px]">
                <BookOpen className="w-16 h-16 text-gold-400/40" />
              </div>
              <div className="bg-white p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-gold-500 text-white text-xs font-bold uppercase
                                   tracking-wider px-3 py-1 rounded-full">
                    Destaque
                  </span>
                  <span className="text-gold-600 text-xs font-semibold">{featured.category}</span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4 leading-tight
                               group-hover:text-gold-600 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                    <Clock className="w-4 h-4" />
                    {featured.time} de leitura
                  </div>
                  <div className="flex items-center gap-2 text-gold-600 font-semibold text-sm">
                    Leia o artigo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Grade de artigos */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map(({ category, title, excerpt, href, time }) => (
              <Link key={title} href={href} className="card-hover group block bg-white rounded-2xl">
                <div className="aspect-[16/9] bg-gradient-to-br from-navy-900 to-navy-800
                                rounded-t-2xl flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-gold-400/40" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gold-600 text-xs font-semibold uppercase tracking-wider">
                      {category}
                    </span>
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {time}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-navy-900 mb-3 leading-snug
                                 group-hover:text-gold-600 transition-colors">
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{excerpt}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-gold-600 text-sm font-semibold">
                    Leia mais
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Paginação / Carregar mais */}
          <div className="text-center mt-14">
            <button className="btn-outline-navy">
              Carregar mais artigos
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 section-navy">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Receba os melhores artigos no seu e-mail.
          </h2>
          <p className="text-white/60 mb-8">
            Uma vez por semana. Sem spam. Só conteúdo que vale seu tempo.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3.5
                         text-white placeholder:text-white/40 text-sm
                         focus:outline-none focus:border-gold-400 transition-colors"
            />
            <button
              type="submit"
              className="btn-gold whitespace-nowrap"
            >
              Quero receber
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
