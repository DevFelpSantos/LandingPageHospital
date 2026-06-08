'use client'

import { useEffect, useState } from 'react'
import { Menu, X, HeartHandshake } from 'lucide-react'
import { navLinks } from '@/lib/site-data'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 py-2 shadow-[0_2px_16px_rgba(0,0,0,0.08)] backdrop-blur-md'
          : 'bg-background/40 py-4 backdrop-blur-sm'
      }`}
    >
      <nav
        className="container mx-auto flex max-w-6xl items-center justify-between px-4"
        aria-label="Navegação principal"
      >
        <a
          href="#hero"
          className="flex items-center gap-2 font-heading text-xl font-bold text-primary"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <HeartHandshake className="size-5" aria-hidden="true" />
          </span>
          Materday
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#agendamento"
          className="hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-light lg:inline-flex"
        >
          Agendar Consulta
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 items-center justify-center rounded-lg text-primary lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="container mx-auto mt-2 max-w-6xl px-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1 rounded-2xl bg-background p-4 shadow-[0_8px_32px_rgba(27,94,138,0.12)]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#agendamento"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-primary px-6 py-3 text-center text-base font-semibold text-primary-foreground"
              >
                Agendar Consulta
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
