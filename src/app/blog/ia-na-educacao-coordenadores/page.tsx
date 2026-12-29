import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'IA na educação: o que coordenadores precisam saber agora',
  description:
    'Inteligência Artificial não vai substituir o coordenador — mas o coordenador que usa IA vai superar o que não usa. Saiba como começar.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Tecnologia na Educação</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            IA na educação: o que coordenadores precisam saber agora
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 10 min de leitura</span>
            <span>•</span>
            <span>Por Adna Jaqueline</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

            <p className="text-xl text-gray-600 font-serif italic border-l-4 border-gold-400 pl-5">
              A IA não vai substituir o coordenador pedagógico. Mas o coordenador que sabe usar IA vai ser muito mais eficiente do que o que não usa.
            </p>

            <p>
              Quando comecei a usar Inteligência Artificial no meu trabalho como coordenadora, a primeira reação de colegas foi desconfiança. "Isso é coisa de professor preguiçoso." Hoje, depois de meses usando no dia a dia, posso dizer com clareza: a IA não substitui o olhar humano da coordenação — ela libera tempo para que esse olhar aconteça de verdade.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O que a IA pode fazer pela coordenação</h2>

            <div className="space-y-4 my-6">
              {[
                { label: 'Redigir documentos e comunicados', desc: 'Atas de reunião, comunicados para famílias, relatórios de acompanhamento. A IA produz um rascunho em segundos. Você revisa, ajusta o tom e assina. O que levava 40 minutos, agora leva 10.' },
                { label: 'Analisar dados pedagógicos', desc: 'Cole numa planilha as médias das turmas e peça à IA para identificar padrões, turmas em alerta e sugestões de ação. Ela não substitui sua leitura pedagógica, mas acelera a triagem.' },
                { label: 'Montar roteiros de formação', desc: 'Descreva o perfil da sua equipe, o tema e o objetivo. A IA sugere uma sequência didática, atividades e perguntas reflexivas. Você adapta para a sua realidade.' },
                { label: 'Criar instrumentos de avaliação', desc: 'Rubricas, fichas de observação de aula, checklists de acompanhamento pedagógico. Em minutos.' },
                { label: 'Pesquisar legislação e embasamento teórico', desc: 'Precisa justificar uma decisão com base na BNCC ou na LDB? A IA localiza os artigos e constrói o argumento. Você confere e usa.' },
              ].map(({ label, desc }) => (
                <div key={label} className="flex gap-4 p-5 bg-cream rounded-xl">
                  <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">{label}</p>
                    <p className="text-gray-600 text-sm mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O que a IA não pode substituir</h2>
            <p>
              A escuta empática com o professor que está esgotado. O olhar que percebe que uma turma está agitada por algo que não está nos dados. O julgamento de quando agir com rigor e quando agir com cuidado. A relação de confiança que se constrói ao longo do tempo.
            </p>
            <p>
              Isso é coordenação. A IA é ferramenta — e ferramenta boa, nas mãos certas.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Por onde começar</h2>
            <p>
              Se você nunca usou IA, minha sugestão é simples: escolha uma tarefa repetitiva que você faz toda semana — um comunicado, uma ata, um relatório — e experimente pedir à IA que faça um rascunho. Observe o resultado. Edite. Use.
            </p>
            <p>
              Em duas semanas, você vai perceber quanto tempo estava gastando em coisas que a tecnologia pode agilizar — e quanto desse tempo pode ser devolvido ao que só você pode fazer.
            </p>

          </div>

          <div className="mt-16 pt-10 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-2">Escrito por</p>
            <p className="font-serif text-lg font-semibold text-navy-900">Adna Jaqueline</p>
            <p className="text-gray-500 text-sm">Coordenadora Pedagógica e Mentora de Educadores</p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link href="/mentoria/individual" className="btn-gold">
              Quero uma Mentoria <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/blog" className="btn-outline-navy">
              Ver mais artigos
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
