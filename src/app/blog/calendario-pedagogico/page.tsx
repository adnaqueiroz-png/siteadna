import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Como construir um calendário pedagógico que orienta o ano inteiro',
  description:
    'Um calendário pedagógico bem construído é o mapa da sua escola. Saiba como criar um estratégico que toda a equipe realmente use.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Planejamento Escolar</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Como construir um calendário pedagógico que orienta o ano inteiro
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 9 min de leitura</span>
            <span>•</span>
            <span>Por Adna Jaqueline</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

            <p className="text-xl text-gray-600 font-serif italic border-l-4 border-gold-400 pl-5">
              O coordenador que não se antecipa passa o ano sendo surpreendido. O calendário pedagógico é o instrumento que muda isso.
            </p>

            <p>
              A maioria dos calendários escolares lista eventos. O calendário pedagógico vai além: ele conecta cada evento a uma ação de coordenação, define antecedências e mantém toda a equipe orientada. É a diferença entre ter um mapa e andar sem direção.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Por que o calendário comum não é suficiente</h2>
            <p>
              O calendário institucional diz que a reunião de pais é no dia 15. Mas quem prepara os dados? Quem avisa os professores? Quem monta a pauta? Quem reserva o espaço? Sem essas respostas mapeadas com antecedência, o dia 15 vira caos.
            </p>
            <p>
              O calendário pedagógico responde a essas perguntas antes que o problema apareça.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O que deve constar no calendário pedagógico</h2>

            <div className="space-y-4 my-6">
              {[
                { label: 'Eventos institucionais', desc: 'Reuniões de pais, conselhos de classe, ciclos avaliativos, recuperações, formações, eventos culturais, datas comemorativas com intencionalidade pedagógica.' },
                { label: 'Ações da coordenação', desc: 'Para cada evento, quais as ações que precisam acontecer antes, durante e depois? Com qual antecedência? Quem é responsável por cada uma?' },
                { label: 'Marcos de acompanhamento', desc: 'Quando você vai analisar os dados das turmas? Quando vai observar aulas? Quando vai fazer as devolutivas individuais dos professores?' },
                { label: 'Formações planejadas', desc: 'Data, tema, formato e quem vai conduzir. Isso evita que a formação seja sempre o que sobra depois que tudo o mais foi encaixado.' },
                { label: 'Alertas de antecedência', desc: 'Defina o que precisa ser feito 30 dias antes, 15 dias antes, 1 semana antes de cada evento importante.' },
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

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Como construir na prática</h2>
            <p>Sigo esses passos no início de cada ano — e recomendo para qualquer coordenador:</p>
            <ol className="space-y-3 my-4 text-sm text-gray-700 list-decimal pl-5">
              <li>Liste todos os eventos do calendário institucional do ano</li>
              <li>Para cada evento, defina as ações necessárias e as antecedências</li>
              <li>Adicione seus marcos pessoais de coordenação (observações de aula, devolutivas, análise de dados)</li>
              <li>Distribua as formações ao longo do ano — no mínimo uma por mês</li>
              <li>Revise mensalmente e ajuste conforme a realidade</li>
            </ol>

            <p>
              Um calendário pedagógico bem feito no início de janeiro te salva de dezenas de crises ao longo do ano. Esse tempo de planejamento é um dos melhores investimentos que a coordenação pode fazer.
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
