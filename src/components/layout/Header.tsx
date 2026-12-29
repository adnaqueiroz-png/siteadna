'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'

const services = [
  { name: 'Mentoria Individual',          href: '/mentoria/individual' },
  { name: 'Mentoria para Coordenadores',  href: '/mentoria/coordenadores' },
  { name: 'Consultoria para Escolas',     href: '/consultoria' },
  { name: 'Formação de Professores',      href: '/formacao' },
  { name: 'Workshops e Palestras',        href: '/eventos' },
]

const navLinks = [
  { name: 'Sobre',              href: '/sobre' },
  { name: 'Serviços',          href: '#',       children: services },
  { name: 'Blog',              href: '/blog' },
  { name: 'Materiais Gratuitos', href: '/gratuitos' },
  { name: 'Contato',           href: '/contato' },
]

export default function Header() {
  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [dropdown,       setDropdown]       = useState<string | null>(null)
  const [mobileServices, setMobileServices] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled || mobileOpen
          ? 'bg-navy-900 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5 group">
            <span className="font-serif text-xl md:text-2xl font-bold text-white tracking-tight">
              Adna Jaqueline
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 group-hover:scale-150 transition-transform duration-300" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setDropdown(item.name)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button className="flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium transition-colors">
                    {item.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        dropdown === item.name ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {dropdown === item.name && (
                    <div className="absolute top-full left-0 mt-3 w-60 bg-white rounded-2xl shadow-2xl py-2 border border-gray-100 animate-fade-in">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-5 py-3 text-sm text-gray-700 hover:bg-cream hover:text-navy-900 font-medium transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/mentoria/individual"
              className="hidden lg:inline-flex btn-gold py-2.5 px-6 text-sm"
            >
              Quero Mentoria
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-6 border-t border-white/15 animate-fade-in">
            <nav className="flex flex-col mt-4 gap-1">
              {navLinks.map((item) =>
                item.children ? (
                  <div key={item.name}>
                    <button
                      onClick={() => setMobileServices(!mobileServices)}
                      className="w-full flex items-center justify-between px-2 py-3 text-white/80 hover:text-white font-medium transition-colors"
                    >
                      {item.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${mobileServices ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileServices && (
                      <div className="pl-4 flex flex-col gap-1 mb-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block py-2.5 px-2 text-white/60 hover:text-white text-sm transition-colors"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-2 py-3 text-white/80 hover:text-white font-medium transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              )}

              <Link
                href="/mentoria/individual"
                className="mt-4 btn-gold justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Quero Mentoria
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
