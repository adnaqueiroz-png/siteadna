import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, CheckCircle, Star, Users, Clock, Target,
  MessageCircle, BookOpen, Award, Shield, FileText,
  LayoutGrid, ClipboardList, Calendar, Lock,
} from 'lucide-react'

const WA = 'https://wa.me/5581999937711?text=Ol%C3%A1%2C+Adna!+Vim+pelo+site+e+quero+saber+mais+sobre+a+mentoria+individual.'

export const metadata: Metadata = {
  title: 'Mentoria Individual — Para Coordenadores e Gestores',
  description:
    'Mentoria individual com Adna Jaqueline para coordenadores pedagógicos e gestores escolares. ' +
    'Método prático, acompanhamento real e resultados que aparecem na sua escola.',
}

const includes = [
  { icon: MessageCircle, title: 'Sessões 1:1',       desc: 'Encontros individuais de 60 a 90 minutos, com foco total na sua realidade e nos seus desafios.' },
  { icon: Target,        title: 'Plano de Ação',      desc: 'Saída de cada sessão com um plano de ação claro, com prioridades e próximos passos definidos.' },
  { icon: Clock,         title: 'Suporte Contínuo',   desc: 'Acompanhamento entre sessões por mensagem para dúvidas, reflexões e ajustes no percurso.' },
  { icon: Users,         title: 'Comunidade',         desc: 'Acesso ao grupo exclusivo de mentees para troca de experiências e aprendizado colaborativo.' },
  { icon: Award,         title: 'Certificado',        desc: 'Certificado de participação ao concluir o programa de mentoria.' },
  { icon: BookOpen,      title: 'Kit de Materiais',   desc: '6 materiais exclusivos — guias, templates, planners e checklists — entregues ao longo da mentoria.' },
]

const bonus = [
  { icon: FileText,      tag: 'E-book',         title: 'Guia da Coordenação Pedagógica Organizada',          desc: '5 capítulos + método das 3 camadas + checklist semanal.' },
  { icon: LayoutGrid,    tag: 'Pack Templates',  title: 'Kit do Coordenador Pedagógico',                      desc: 'Feedback 3C, plano de ação, ficha docente e mais — prontos para usar.' },
  { icon: ClipboardList, tag: 'Checklist',       title: 'Checklist do Início do Ano Letivo',                  desc: '50 ações em 5 áreas: equipe, alunos, currículo, famílias e gestão.' },
  { icon: Calendar,      tag: 'Planner',         title: 'Planner do Coordenador Pedagógico',                  desc: 'Visão mensal, semanal e diário de bordo — para a rotina real.' },
  { icon: FileText,      tag: 'E-book',          title: 'Guia de Feedback para Professores',                  desc: 'Método 3C + frases prontas + os 5 erros mais comuns e como evitá-los.' },
  { icon: BookOpen,      tag: 'Mini-curso',      title: 'Organize sua Coordenação em 5 Dias',                 desc: '1 ação por dia, com reflexão guiada e espaço para registro.' },
]

const results = [
  'Rotina de coordenação organizada e sustentável',
  'Clareza sobre papéis, prioridades e entregas',
  'Método de feedback e acompanhamento docente',
  'Ferramentas práticas para o dia a dia da gestão',
  'Liderança mais segura, humana e eficiente',
  'Estratégias de gestão de conflitos e pessoas',
  'Visão sistêmica do trabalho pedagógico',
  'Plano de desenvolvimento profissional estruturado',
]

const faq = [
  {
    q: 'Para quem é a mentoria individual?',
    a: 'Para coordenadores pedagógicos, vice-diretores, diretores e profissionais em transição para cargos de liderança escolar. Tanto iniciantes quanto experientes que querem evoluir.',
  },
  {
    q: 'Como funcionam as sessões?',
    a: 'As sessões acontecem de forma online (Google Meet ou Zoom), com duração de 60 a 90 minutos. A frequência é definida juntos — normalmente quinzenal ou mensal.',
  },
  {
    q: 'Qual é o investimento?',
    a: 'Os valores variam de acordo com o formato e a duração do programa. Agende uma conversa para receber uma proposta personalizada.',
  },
  {
    q: 'Quanto tempo dura a mentoria?',
    a: 'O programa padrão tem duração de 3 a 6 meses. Também há formatos de sessão avulsa para consultas pontuais.',
  },
  {
    q: 'Tem garantia?',
    a: 'Sim. Se após a primeira sessão você sentir que não é para você, devolvemos o valor integralmente.',
  },
]

export default function MentoriaIndividualPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Mentoria Individual
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Você já sabe muito. O que falta é{' '}
            <span className="text-gold-400 italic">clareza, método</span>{' '}
            e alguém que acredite no seu potencial.
          </h1>
          <p className="text-white/65 text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Na mentoria individual, você tem acompanhamento personalizado, ferramentas
            práticas e suporte real para crescer como coordenador ou gestor escolar —
            sem precisar descobrir tudo sozinho.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-gold-lg">
              <MessageCircle className="w-5 h-5" />
              Falar com a Adna agora
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#o-que-inclui" className="btn-outline-white text-lg py-4 px-10">
              Ver o que inclui
            </a>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center">
            <span className="gold-line" />
            Você se identifica com isso?
          </p>
          <h2 className="section-title mb-8">
            A coordenação não vem com manual.
          </h2>
          <div className="space-y-4 text-left">
            {[
              'Você se sente sobrecarregada com demandas que não param de crescer.',
              'Sente que apaga incêndios o dia todo e nunca chega no que realmente importa.',
              'Tem dificuldade de dar feedback para professores sem gerar conflito.',
              'Não sabe como estruturar sua rotina de forma que seja sustentável.',
              'Sente insegurança na hora de liderar e cobrar resultados da equipe.',
              'Quer crescer profissionalmente, mas não sabe por onde começar.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-cream rounded-xl p-4">
                <div className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0 mt-2.5" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-lg mt-8 leading-relaxed">
            Se você se reconheceu em algum desses pontos, a mentoria individual
            foi feita para você.
          </p>
        </div>
      </section>

      {/* O que inclui */}
      <section id="o-que-inclui" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              O programa
            </p>
            <h2 className="section-title mb-4">O que está incluso na mentoria.</h2>
            <p className="section-subtitle mx-auto text-center">
              Cada elemento foi pensado para garantir que você avance com clareza
              e suporte em cada etapa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {includes.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-hover p-8">
                <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center
                                justify-center mb-5">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section className="py-24 section-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center text-gold-400">
              <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
              O que você vai conquistar
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
              Resultados concretos, não promessas.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {results.map((r) => (
              <div key={r} className="flex items-center gap-3 bg-white/5 border border-white/10
                                      rounded-xl p-5">
                <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span className="text-white/80 text-sm">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Quem já transformou sua gestão
            </p>
            <h2 className="section-title">O que dizem os mentees.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name:   'Mariana Costa',
                role:   'Coordenadora Pedagógica — Recife/PE',
                text:   'Em 3 meses de mentoria, organizei minha rotina, aprendi a dar feedback sem conflito e comecei a ter tempo para o que realmente importa. Nunca imaginei que poderia transformar tanto em tão pouco tempo.',
                stars:  5,
              },
              {
                name:   'Fernanda Lima',
                role:   'Coordenadora Anos Iniciais — Fortaleza/CE',
                text:   'A Adna não te dá respostas prontas. Ela te ajuda a pensar com mais clareza. E isso é muito mais valioso. Hoje me sinto uma líder de verdade, não só alguém que resolve problemas.',
                stars:  5,
              },
            ].map(({ name, role, text, stars }) => (
              <div key={name} className="bg-cream rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-gray-700 font-serif italic leading-relaxed mb-6">"{text}"</p>
                <div>
                  <p className="font-semibold text-navy-900 text-sm">{name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Bônus exclusivos
            </p>
            <h2 className="section-title mb-4">
              Kit completo de materiais — só para mentees.
            </h2>
            <p className="section-subtitle mx-auto text-center">
              Além das sessões, você recebe 6 materiais desenvolvidos especialmente
              para a realidade da coordenação pedagógica. Tudo prático. Tudo aplicável
              no dia seguinte.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {bonus.map(({ icon: Icon, tag, title, desc }) => (
              <div key={title} className="relative card-hover p-7 border-2 border-gold-100 overflow-hidden">
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-navy-900
                                text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  <Lock className="w-3 h-3" />
                  Exclusivo
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-50 border border-gold-200
                                  flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold-600" />
                  </div>
                  <span className="text-gold-600 text-xs font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                </div>
                <h3 className="font-serif text-base font-semibold text-navy-900 mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-10 text-center">
            <p className="text-gold-400 text-sm font-bold uppercase tracking-widest mb-3">
              Tudo isso incluído na mentoria
            </p>
            <h3 className="font-serif text-3xl font-bold text-white mb-4">
              6 sessões + 6 materiais + suporte contínuo.
            </h3>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              Uma conversa de 30 minutos — sem compromisso — para entender sua realidade
              e ver se a mentoria faz sentido para você agora.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-lg inline-flex"
            >
              <MessageCircle className="w-5 h-5" />
              Quero conhecer a mentoria
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-tag justify-center">
              <span className="gold-line" />
              Dúvidas frequentes
            </p>
            <h2 className="section-title">Perguntas e respostas.</h2>
          </div>

          <div className="space-y-4">
            {faq.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-navy-900 mb-3">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-gold-400 mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold text-white mb-5">
            Garantia de 100% de satisfação.
          </h2>
          <p className="text-white/65 text-lg leading-relaxed mb-10">
            Se após a primeira sessão você sentir que a mentoria não é para você,
            devolvemos o valor integralmente. Sem burocracia, sem perguntas.
            O risco é zero — o ganho pode ser enorme.
          </p>
          <Link href={WA} className="btn-gold-lg">
            Agendar minha conversa gratuita
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-white/35 text-sm mt-5">
            Sem compromisso. Uma conversa de 30 minutos para entender sua realidade.
          </p>
        </div>
      </section>
    </>
  )
}
