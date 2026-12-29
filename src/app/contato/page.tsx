import type { Metadata } from 'next'
import { Mail, MapPin, Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contato — Fale com Adna Jaqueline',
  description:
    'Entre em contato com Adna Jaqueline para mentoria, consultoria, formação de professores, ' +
    'palestras ou qualquer dúvida sobre gestão educacional.',
}

const options = [
  {
    icon:  MessageCircle,
    title: 'Mentoria Individual',
    desc:  'Para coordenadores e gestores que querem crescimento acelerado e acompanhamento personalizado.',
    cta:   'Falar sobre mentoria',
    value: 'mentoria-individual',
  },
  {
    icon:  Mail,
    title: 'Consultoria para Escolas',
    desc:  'Para diretores e mantenedores que querem transformar a gestão da sua instituição.',
    cta:   'Falar sobre consultoria',
    value: 'consultoria',
  },
  {
    icon:  MessageCircle,
    title: 'Palestras e Workshops',
    desc:  'Para eventos, semanas pedagógicas, formações e conferências educacionais.',
    cta:   'Solicitar proposta',
    value: 'palestra',
  },
]

export default function ContatoPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-tag justify-center text-gold-400 mb-4">
            <span className="w-12 h-0.5 bg-gold-400 rounded-full" />
            Contato
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-5">
            Vamos <span className="text-gold-400 italic">conversar?</span>
          </h1>
          <p className="text-white/65 text-xl leading-relaxed">
            Seja para uma mentoria, uma consultoria, uma palestra ou só uma dúvida —
            estou aqui. Respondo pessoalmente.
          </p>
        </div>
      </section>

      {/* Opções de contato */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {options.map(({ icon: Icon, title, desc, cta, value }) => (
              <div key={title} className="card-hover p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-navy-900 flex items-center
                                justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
                <button
                  className="text-gold-600 font-semibold text-sm hover:text-gold-700 transition-colors"
                  data-assunto={value}
                >
                  {cta} →
                </button>
              </div>
            ))}
          </div>

          {/* Formulário + Informações */}
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-8">
                Envie sua mensagem.
              </h2>
              <ContactForm />
            </div>

            {/* Info lateral */}
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-navy-900 mb-5">Informações</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">E-mail</p>
                      <p className="text-gray-500 text-sm">adnajaqueline.educ@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Localização</p>
                      <p className="text-gray-500 text-sm">Paulista, Pernambuco — Brasil</p>
                      <p className="text-gray-400 text-xs mt-0.5">Atendimento online para todo o Brasil</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-navy-900 mb-5">Redes sociais</h3>
                <div className="space-y-3">
                  {[
                    { icon: Instagram, name: 'Instagram', handle: '@adnajaqueline', href: 'https://instagram.com/adnajaqueline' },
                    { icon: Linkedin,  name: 'LinkedIn',  handle: 'Adna Jaqueline',  href: 'https://linkedin.com/in/adnajaqueline' },
                    { icon: Youtube,   name: 'YouTube',   handle: '@adnajaqueline', href: 'https://youtube.com/@adnajaqueline' },
                  ].map(({ icon: Icon, name, handle, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream
                                 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-navy-900 flex items-center
                                      justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-gold-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 group-hover:text-navy-900">
                          {name}
                        </p>
                        <p className="text-xs text-gray-400">{handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-navy-900 rounded-2xl p-6 text-white">
                <p className="font-serif text-lg font-semibold mb-2">
                  Tempo de resposta
                </p>
                <p className="text-white/65 text-sm leading-relaxed">
                  Respondo todas as mensagens em até 48 horas úteis.
                  Para urgências, prefira o Instagram.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
