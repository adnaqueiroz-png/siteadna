import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    template: '%s | Adna Jaqueline',
    default:  'Adna Jaqueline — Especialista em Gestão Educacional e Liderança Escolar',
  },
  description:
    'Adna Jaqueline: especialista em Gestão Educacional, Liderança Escolar e Formação de Professores. ' +
    'Mentoria, consultoria e formação para coordenadores e gestores que transformam escolas.',
  keywords: [
    'coordenação pedagógica',
    'gestão escolar',
    'formação de professores',
    'liderança educacional',
    'coordenador pedagógico',
    'mentoria para coordenadores',
    'consultoria pedagógica',
    'educação básica',
    'planejamento pedagógico',
    'Adna Jaqueline',
  ],
  authors:  [{ name: 'Adna Jaqueline' }],
  creator:  'Adna Jaqueline',
  openGraph: {
    type:      'website',
    locale:    'pt_BR',
    url:       'https://adnajaqueline.com.br',
    siteName:  'Adna Jaqueline',
    title:     'Adna Jaqueline — Especialista em Gestão Educacional',
    description:
      'Mentoria, consultoria e formação para coordenadores e gestores que querem transformar suas escolas.',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Adna Jaqueline — Gestão Educacional',
    description: 'Especialista em Gestão Educacional e Liderança Escolar.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
