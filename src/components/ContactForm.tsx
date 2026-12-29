'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'

const assuntos = [
  'Mentoria Individual',
  'Mentoria para Coordenadores',
  'Consultoria para Escolas',
  'Formação de Professores',
  'Palestra ou Workshop',
  'Outro assunto',
]

export default function ContactForm() {
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name:    '',
    email:   '',
    role:    '',
    subject: '',
    message: '',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Integre aqui com a rota /api/contact ou serviço de email
    await new Promise((r) => setTimeout(r, 1200))
    setSent(true)
    setLoading(false)
  }

  const inputClass =
    'w-full bg-white border border-gray-200 rounded-xl px-5 py-3.5 text-gray-900 text-sm ' +
    'placeholder:text-gray-400 focus:outline-none focus:border-gold-400 focus:ring-1 ' +
    'focus:ring-gold-400 transition-colors'

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-gold-500" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">
          Mensagem enviada!
        </h3>
        <p className="text-gray-500 max-w-sm leading-relaxed">
          Obrigada pelo contato, {form.name}. Vou responder em até 48 horas úteis.
          Até logo!
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Seu nome <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={set('name')}
            placeholder="Como você se chama?"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            E-mail <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={set('email')}
            placeholder="seu@email.com.br"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Sua função / cargo
        </label>
        <input
          type="text"
          value={form.role}
          onChange={set('role')}
          placeholder="Ex: Coordenadora Pedagógica"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Assunto <span className="text-red-400">*</span>
        </label>
        <select
          required
          value={form.subject}
          onChange={set('subject')}
          className={inputClass}
        >
          <option value="" disabled>Selecione o assunto</option>
          {assuntos.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Mensagem <span className="text-red-400">*</span>
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={set('message')}
          placeholder="Conte um pouco sobre você e como posso te ajudar..."
          className={inputClass + ' resize-none'}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? 'Enviando...' : (
          <>
            Enviar mensagem
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}
