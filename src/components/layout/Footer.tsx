import Link from 'next/link'
import { Instagram, Linkedin, Youtube, Mail, MapPin } from 'lucide-react'

const links = {
  sobre: [
    { name: 'Minha Trajetória', href: '/sobre' },
    { name: 'Minha História',   href: '/sobre/historia' },
    { name: 'Método de Trabalho', href: '/sobre#metodo' },
  ],
  servicos: [
    { name: 'Mentoria Individual',         href: '/mentoria/individual' },
    { name: 'Mentoria para Coordenadores', href: '/mentoria/coordenadores' },
    { name: 'Consultoria para Escolas',    href: '/consultoria' },
    { name: 'Formação de Professores',     href: '/formacao' },
    { name: 'Workshops e Palestras',       href: '/eventos' },
  ],
  conteudo: [
    { name: 'Blog',                href: '/blog' },
    { name: 'Materiais Gratuitos', href: '/gratuitos' },
    { name: 'Podcast',             href: '/podcast' },
    { name: 'Loja',                href: '/loja' },
  ],
}

const social = [
  { name: 'Instagram', href: 'https://instagram.com/adnajaqueline', icon: Instagram },
  { name: 'LinkedIn',  href: 'https://linkedin.com/in/adnajaqueline', icon: Linkedin },
  { name: 'YouTube',   href: 'https://youtube.com/@adnajaqueline', icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Newsletter strip */}
      <div className="bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-serif text-xl font-semibold text-navy-900">
                Receba conteúdo toda semana.
              </p>
              <p className="text-navy-800 text-sm mt-1">
                Dicas, ferramentas e reflexões para sua gestão pedagógica.
              </p>
            </div>
            <form className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 md:w-72 px-5 py-3 rounded-full text-gray-900 text-sm
                           focus:outline-none focus:ring-2 focus:ring-navy-900"
              />
              <button
                type="submit"
                className="bg-navy-900 hover:bg-navy-800 text-white font-semibold
                           px-6 py-3 rounded-full transition-colors text-sm whitespace-nowrap"
              >
                Quero receber
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-1.5 mb-4">
              <span className="font-serif text-2xl font-bold text-white">Adna Jaqueline</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Especialista em Gestão Educacional, Liderança Escolar e Formação de Professores.
              Ajudando educadores a construírem escolas que transformam vidas.
            </p>
            <div className="flex items-center gap-2 text-white/50 text-sm mb-2">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>Paulista, Pernambuco — Brasil</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span>adnajaqueline.educ@gmail.com</span>
            </div>

            <div className="flex gap-4 mt-8">
              {social.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center
                             justify-center text-white/60 hover:border-gold-500 hover:text-gold-500
                             transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links: Sobre */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Sobre
            </h4>
            <ul className="space-y-3">
              {links.sobre.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="text-white/55 hover:text-gold-400 text-sm transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Serviços */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Serviços
            </h4>
            <ul className="space-y-3">
              {links.servicos.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="text-white/55 hover:text-gold-400 text-sm transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Conteúdo */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Conteúdo
            </h4>
            <ul className="space-y-3">
              {links.conteudo.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="text-white/55 hover:text-gold-400 text-sm transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row
                        items-center justify-between gap-4 text-white/35 text-xs">
          <p>© {new Date().getFullYear()} Adna Jaqueline. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacidade" className="hover:text-white/60 transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="hover:text-white/60 transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
