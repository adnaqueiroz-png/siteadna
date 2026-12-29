import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Como planejar uma formação continuada que os professores querem participar',
  description:
    'Cansou de formações que ninguém aplica? Existe um método para criar formações que transformam a prática em sala.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Formação de Professores</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Como planejar uma formação continuada que os professores realmente querem participar
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 7 min de leitura</span>
            <span>•</span>
            <span>Por Adna Jaqueline</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">

            <p className="text-xl text-gray-600 font-serif italic border-l-4 border-gold-400 pl-5">
              O problema não é que professores não querem aprender. É que a maioria das formações não respeita o que eles já sabem.
            </p>

            <p>
              Quantas formações você já organizou — ou participou — onde todo mundo ficou no celular, respondeu educadamente às perguntas e não mudou nada na segunda-feira? Esse não é um problema de comprometimento dos professores. É um problema de design da formação.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O erro mais comum nas formações escolares</h2>
            <p>
              Trazer alguém de fora para falar sobre teoria que não conecta com a realidade daquelas turmas, daquela escola, daqueles alunos. O professor sai da formação sem saber o que fazer com o que ouviu.
            </p>
            <p>
              Formação que transforma parte de uma pergunta real: <strong className="text-navy-900">o que está desafiando nossa equipe agora?</strong>
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Os 5 princípios de uma formação que funciona</h2>

            <div className="space-y-4 my-6">
              {[
                { label: '1. Parte da prática real', desc: 'Use casos da própria escola. Uma situação que aconteceu na semana passada. Uma dúvida que surgiu no planejamento. Isso conecta imediatamente e gera engajamento genuíno.' },
                { label: '2. Respeita o que o professor já sabe', desc: 'Comece pela escuta. O que eles já fazem que funciona? A formação não é para corrigir — é para ampliar. Essa mudança de postura muda tudo.' },
                { label: '3. Tem aplicação imediata', desc: 'Ao final de cada formação, o professor precisa sair com algo concreto para aplicar na próxima aula. Um recurso, uma estratégia, uma pergunta para fazer à turma.' },
                { label: '4. Tem continuidade', desc: 'Formação única não forma. Crie uma sequência: formação, aplicação, devolutiva, nova formação. O ciclo é o que consolida a mudança.' },
                { label: '5. Celebra os avanços', desc: 'Reserve tempo para professores compartilharem o que funcionou. Quando um colega conta um resultado positivo, é mais poderoso do que qualquer palestrante.' },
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

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Um roteiro simples para começar</h2>
            <p>Toda formação que planejo segue essa estrutura de 90 minutos:</p>
            <ul className="space-y-2 my-4 text-sm text-gray-700">
              <li><strong>0–15 min:</strong> Aquecimento — uma pergunta, um caso, uma imagem que abre a discussão</li>
              <li><strong>15–45 min:</strong> Aprofundamento — conteúdo, teoria ou estratégia conectada ao desafio real</li>
              <li><strong>45–70 min:</strong> Prática — os professores experimentam, discutem, criam algo juntos</li>
              <li><strong>70–90 min:</strong> Comprometimento — cada um define o que vai aplicar e quando</li>
            </ul>

            <p>
              Simples. Mas a simplicidade é intencional. Formação boa não é complicada — é bem planejada.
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
