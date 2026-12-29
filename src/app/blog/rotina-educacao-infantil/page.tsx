import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Rotina na Educação Infantil: como estruturar com intencionalidade pedagógica',
  description:
    'A rotina não é engessamento — é segurança. Aprenda a estruturar a rotina da Educação Infantil de forma intencionalmente pedagógica.',
}

export default function Post() {
  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">Educação Infantil</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Rotina na Educação Infantil: como estruturar com intencionalidade pedagógica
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
              Criança pequena não precisa de improviso — precisa de previsibilidade. A rotina é o chão que ela pisa para ousar brincar, explorar e aprender.
            </p>

            <p>
              Um dos maiores equívocos sobre a Educação Infantil é o de que rotina engessa. Coordenando esse segmento há anos, posso afirmar o oposto: é a rotina que cria a liberdade. Quando a criança sabe o que vem depois, ela se sente segura para se envolver de verdade com o que está acontecendo agora.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Rotina não é horário — é intencionalidade</h2>
            <p>
              Existe uma diferença fundamental entre ter um horário fixo e ter uma rotina intencional. O horário diz <em>quando</em>. A rotina pedagógica diz <em>por que</em> e <em>para que</em>.
            </p>
            <p>
              O momento da roda não é só para sentar e chamar presença. É o espaço de construção da identidade do grupo, de linguagem oral, de pertencimento. O recreio não é pausa da aprendizagem — é aprendizagem pelo corpo, pela relação, pelo jogo simbólico.
            </p>
            <p>
              Quando o professor entende o <em>para que</em> de cada momento, ele conduz com outro nível de presença.
            </p>

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">Os pilares de uma rotina bem estruturada</h2>

            <div className="space-y-4 my-6">
              {[
                { label: 'Acolhida intencional', desc: 'O momento de chegada define o tom do dia. Um ritual de boas-vindas — canção, chamada com nome, roda de conversa — comunica à criança que ela é esperada e bem-vinda. Isso não é formalidade: é vínculo.' },
                { label: 'Alternância entre concentração e movimento', desc: 'Criança pequena não sustenta atenção por longos períodos. A rotina precisa alternar momentos de escuta e concentração com momentos de movimento, exploração e jogo livre. Respeitar isso é respeitar o desenvolvimento.' },
                { label: 'Momentos de escolha', desc: 'Mesmo na Educação Infantil, a criança precisa de momentos onde decide. Que canto explorar? Com quem brincar? O que construir? Essas escolhas desenvolvem autonomia, responsabilidade e identidade.' },
                { label: 'Encerramento com sentido', desc: 'O final do dia merece tanto cuidado quanto o início. Um momento de organização do espaço, de retomada do que foi vivido, de preparação para a saída ensina autorregulação e pertencimento ao grupo.' },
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

            <h2 className="font-serif text-2xl font-bold text-navy-900 mt-10 mb-4">O papel da coordenação na construção da rotina</h2>
            <p>
              O coordenador não é quem define a rotina — é quem ajuda o professor a compreendê-la e aprimorá-la. Isso acontece na devolutiva do planejamento, na observação de aula, nas formações continuadas.
            </p>
            <p>
              Quando você observa uma rotina e pergunta "por que esse momento acontece assim?" ao invés de dizer "faça diferente", você desenvolve o professor. E um professor que compreende o propósito de cada escolha pedagógica é infinitamente mais eficaz do que aquele que apenas cumpre um cronograma.
            </p>
            <p>
              Essa é a educação que transforma. E ela começa pela rotina.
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
