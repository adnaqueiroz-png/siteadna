'use client'

import { useState } from 'react'
import { X, Download, CheckCircle, Loader2 } from 'lucide-react'

interface DownloadModalProps {
  material: { title: string; file: string } | null
  onClose: () => void
}

export default function DownloadModal({ material, onClose }: DownloadModalProps) {
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [loading, setLoading] = useState(false)
  const [done,    setDone]    = useState(false)

  if (!material) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Simula envio (aqui conectar com MailerLite/API futuramente)
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setDone(true)
    // Dispara download após 1s
    setTimeout(() => {
      const link = document.createElement('a')
      link.href = material!.file
      link.download = material!.file.split('/').pop() || 'material'
      link.click()
    }, 1000)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {!done ? (
          <>
            <div className="w-14 h-14 rounded-2xl bg-navy-900 flex items-center justify-center mb-5">
              <Download className="w-7 h-7 text-gold-400" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-2 leading-snug">
              {material.title}
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Informe seu nome e e-mail para receber o material gratuitamente.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-gold-400 transition-colors"
              />
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-gold-400 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-gold justify-center"
              >
                {loading
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Processando...</>
                  : <><Download className="w-4 h-4" /> Baixar gratuitamente</>
                }
              </button>
            </form>
            <p className="text-gray-400 text-xs text-center mt-4">
              Sem spam. Você pode cancelar a qualquer momento.
            </p>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-2">
              Pronto, {name.split(' ')[0]}!
            </h2>
            <p className="text-gray-500 text-sm">
              Seu download começará em instantes. Também enviamos uma cópia para{' '}
              <strong className="text-navy-900">{email}</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
