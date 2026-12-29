import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Como organizar a rotina da coordenação pedagógica sem enlouquecer',
  description:
    'Um método prático com checklist semanal, priorização e ferramentas que coordenadores de alta performance usam no dia a dia.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Gestão Pedagógica</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Como organizar a rotina da coordenação pedagógica sem enlouquecer
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 8 min de leitura</span>
            <span>•</span>
            <span>Por Adna Jaqueline</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

            <p className="text-xl text-gray-600 font-serif italic border-l-4 border-gold-400 pl-5">
              Se você termina o dia sem ter feito nada do que planejou de manhã, esse artigo é para você.
            </p>

            <p>
              A coordenação pedagógica é uma das funções mais bonitas e mais desgastantes da escola. Em dez anos nessa área, aprendi que a sensação de "apagar incêndios o dia inteiro" não é culpa sua — é resultado de uma rotina sem estrutura. E estrutura se constrói com método.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Por que a rotina da coordenação desmorona</h2>

            <p>
              A coordenação é, por natureza, reativa. Professor faltou, você resolve. Aluno em crise, você atende. Reunião de última hora, você participa. O problema não é que isso acontece — é que quando não existe uma estrutura de base, essas urgências tomam o lugar de tudo que é estratégico.
            </p>
            <p>
              O resultado: planejamento que não sai do papel, formações que nunca acontecem, e uma sensação constante de que você está correndo, mas não avançando.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O método das 3 camadas</h2>

            <p>Organizo minha semana em três camadas de prioridade:</p>

            <div className="space-y-4 my-6">
              {[
                { label: 'Camada 1 — Inegociáveis', desc: 'O que precisa acontecer toda semana sem exceção: devolutiva de planejamentos, reunião de alinhamento com a direção, registro no diário de bordo. Bloqueie esses horários na agenda como se fossem aulas.' },
                { label: 'Camada 2 — Estratégicos', desc: 'O que faz a escola avançar: formação de professores, análise de dados, visita a salas. Reserve ao menos 2 blocos de 1h por semana só para isso. Sem interrupção.' },
                { label: 'Camada 3 — Urgências', desc: 'O que chega sem avisar. Reserve uma janela diária de 30 min para absorver essas demandas. Se não aparecer urgência, use para responder mensagens e e-mails.' },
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

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O checklist semanal da coordenação</h2>

            <p>Toda segunda-feira de manhã, antes de qualquer atendimento, respondo a estas perguntas:</p>

            <ul className="space-y-2 my-4">
              {[
                'O que precisa ser feito obrigatoriamente essa semana?',
                'Qual professor precisa de mais atenção agora?',
                'Que dados preciso acompanhar essa semana?',
                'Tem alguma formação, reunião ou evento que exige preparação?',
                'O que ficou pendente da semana passada?',
              ].map((q) => (
                <li key={q} className="flex items-start gap-2 text-gray-700 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  {q}
                </li>
              ))}
            </ul>

            <p>
              Esse ritual de 15 minutos muda tudo. Você para de reagir e começa a liderar.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Uma ferramenta que funciona: o diário de bordo</h2>

            <p>
              Criei o hábito de registrar, ao final de cada dia, três coisas: o que fiz, o que ficou pendente e o que aprendi. Parece simples — e é. Mas em dois meses você tem um mapa completo da sua coordenação: padrões, gargalos, recorrências.
            </p>
            <p>
              Esses dados são ouro na hora de conversar com a direção, justificar decisões e planejar o próximo período.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Comece pequeno, mas comece</h2>

            <p>
              Não precisa transformar tudo de uma vez. Escolha uma coisa dessa lista e implemente essa semana. Só uma. Quando ela virar hábito, adiciona outra.
            </p>
            <p>
              A coordenação organizada não é aquela com a agenda mais cheia — é aquela com clareza sobre o que importa.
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
