'use client'

import { useState } from 'react'
import { Download, CheckCircle, ArrowRight } from 'lucide-react'

export default function LeadMagnetForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [form, setForm] = useState({ name: '', email: '' })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Aqui você integra com MailerLite, ConvertKit, etc.
    await new Promise((r) => setTimeout(r, 1000)) // simula chamada
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <section className="py-24 section-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Texto */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gold-500/15 border border-gold-500/30
                            rounded-full px-4 py-2 mb-6">
              <Download className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-sm font-semibold">Grátis para você</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Guia da Coordenação{' '}
              <span className="text-gold-400 italic">Pedagógica Organizada</span>
            </h2>

            <p className="text-white/65 text-lg leading-relaxed mb-8">
              Chega de coordenação no improviso. Baixe grátis o guia com ferramentas,
              checklists e estratégias para transformar sua rotina como coordenador —
              e ainda ter tempo para o que realmente importa.
            </p>

            <ul className="space-y-3 mb-6">
              {[
                'Checklist semanal da coordenação pedagógica',
                'Modelo de feedback estruturado para professores',
                'Plano de ação pedagógico simplificado',
                'Roteiro de visita de sala de aula',
                'Template de ata de reunião pedagógica',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span className="text-white/70 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Formulário */}
          <div className="bg-white/5 border border-white/15 rounded-3xl p-8 md:p-10
                          backdrop-blur-sm">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-gold-500/15 flex items-center
                                justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-gold-400" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  Chegou! Verifique seu e-mail.
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  O guia foi enviado para {form.email}. Se não encontrar, verifique
                  a caixa de spam ou promoções.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl font-semibold text-white mb-2">
                  Quero o guia gratuito
                </h3>
                <p className="text-white/50 text-sm mb-8">
                  Preencha abaixo e receba no seu e-mail agora.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">
                      Seu nome
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Como você se chama?"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5
                                 text-white placeholder:text-white/35 text-sm
                                 focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">
                      Seu melhor e-mail
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="seu@email.com.br"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5
                                 text-white placeholder:text-white/35 text-sm
                                 focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-gold-lg justify-center mt-2 disabled:opacity-70
                               disabled:cursor-not-allowed"
                  >
                    {loading ? 'Enviando...' : (
                      <>
                        Quero o Guia Gratuito
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-white/35 text-xs text-center pt-1">
                    Sem spam. Seus dados estão seguros. Cancele quando quiser.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
