import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Como dar feedback para professores que realmente transforma',
  description:
    'Feedback não é crítica. Descubra como usar a metodologia certa para desenvolver sua equipe sem criar resistência.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Liderança Educacional</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Como dar feedback para professores que realmente transforma a prática
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 6 min de leitura</span>
            <span>•</span>
            <span>Por Adna Jaqueline</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

            <p className="text-xl text-gray-600 font-serif italic border-l-4 border-gold-400 pl-5">
              Feedback mal dado não desenvolve — afasta. E na escola, afastar um professor é afastar uma turma inteira.
            </p>

            <p>
              Um dos momentos mais delicados da coordenação é a devolutiva ao professor. Feita com cuidado, ela é a ferramenta mais poderosa de desenvolvimento que você tem. Feita de forma errada, ela cria resistência, mágoa e distância.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O que o feedback não é</h2>
            <p>
              Feedback não é reclamar. Não é listar erros. Não é um elogio genérico que não diz nada. E também não é aquele "mas" que anula tudo que veio antes: "Você faz um ótimo trabalho, <em>mas</em>..."
            </p>
            <p>
              Feedback é uma conversa com intenção de desenvolvimento. Ela parte do que você observou, conecta com o impacto nos alunos e termina com um caminho concreto.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">A estrutura que funciona: método 3C</h2>

            <div className="space-y-4 my-6">
              {[
                { label: 'Contexto', desc: 'Comece pelo que você observou de forma específica. Não "você não engaja os alunos" — mas "na atividade de terça, percebi que 6 alunos estavam dispersos durante a explicação inicial".' },
                { label: 'Consequência', desc: 'Conecte o comportamento com o impacto real na aprendizagem ou na turma. Isso tira o julgamento pessoal e coloca o foco nos alunos — que é onde sempre deve estar.' },
                { label: 'Caminho', desc: 'Construa juntos uma alternativa concreta. Não "tente melhorar" — mas "e se experimentarmos iniciar com uma pergunta disparadora antes da explicação? Posso te ajudar a pensar nisso no planejamento de segunda."' },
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

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Antes de dar o feedback, pergunte</h2>
            <p>
              Antes de falar, ouça. "Como você avalia essa atividade?" ou "O que você mudaria se fosse repetir?" muitas vezes traz a resposta que você ia dar — e quando o professor chega sozinho à conclusão, a mudança é muito mais consistente.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O timing importa</h2>
            <p>
              Feedback dado um mês depois do acontecido não serve. Idealmente, deve ser dado em até 48h — enquanto a memória ainda é viva e a mudança ainda é possível. E sempre em particular. Nunca na frente de outros.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">A frequência cria a cultura</h2>
            <p>
              Quando o feedback é raro, ele vira um evento carregado de ansiedade. Quando é frequente e cotidiano — um comentário depois de uma aula observada, uma mensagem de reconhecimento após um projeto bem executado —, ele se torna linguagem natural da equipe.
            </p>
            <p>
              Essa é a diferença entre uma escola que cresce e uma que apenas continua.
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
