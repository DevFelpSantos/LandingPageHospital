import { HeartHandshake, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'
import { navLinks, specialties } from '@/lib/site-data'

export function Footer() {
  return (
    <footer className="bg-[color:var(--foreground)] text-background">
      <div className="container mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a
            href="#hero"
            className="flex items-center gap-2 font-heading text-xl font-bold text-background"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <HeartHandshake className="size-5" aria-hidden="true" />
            </span>
            Materday
          </a>
          <p className="mt-4 text-sm leading-relaxed text-background/70">
            Cuidado humanizado para mães e bebês em Salvador, Bahia. Obstetrícia,
            pediatria, ginecologia e neonatologia com tecnologia de ponta.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="https://www.instagram.com/materday"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Hospital Materday"
              className="flex size-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-primary"
            >
              <Instagram className="size-5" aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/materday"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook do Hospital Materday"
              className="flex size-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-primary"
            >
              <Facebook className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-background">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-background/70 transition-colors hover:text-background"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-background">
            Especialidades
          </h3>
          <ul className="mt-4 space-y-2.5">
            {specialties.map((s) => (
              <li key={s.title}>
                <a
                  href="#especialidades"
                  className="text-sm text-background/70 transition-colors hover:text-background"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-background">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-background/70">
            <li className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-secondary"
                aria-hidden="true"
              />
              Av. Tancredo Neves, 1000 — Caminho das Árvores, Salvador-BA,
              41820-020
            </li>
            <li className="flex items-center gap-2">
              <Phone
                className="size-4 shrink-0 text-secondary"
                aria-hidden="true"
              />
              <a href="tel:+557130000000" className="hover:text-background">
                (71) 3000-0000
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail
                className="size-4 shrink-0 text-secondary"
                aria-hidden="true"
              />
              <a
                href="mailto:contato@materday.com.br"
                className="hover:text-background"
              >
                contato@materday.com.br
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container mx-auto max-w-6xl px-4 py-6 text-center text-sm text-background/60">
          © {new Date().getFullYear()} Hospital Materday Salvador. Projeto
          fictício para portfólio. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
