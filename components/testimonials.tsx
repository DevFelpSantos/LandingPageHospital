import Image from 'next/image'
import { Star } from 'lucide-react'
import { testimonials } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="bg-[color:var(--accent)] py-20 lg:py-28"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-light">
            Histórias reais
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl">
            O que Dizem Nossas Pacientes
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              as="article"
              delay={i * 100}
              className="flex flex-col rounded-2xl bg-card p-7 shadow-[0_4px_24px_rgba(27,94,138,0.08)]"
            >
              <div
                className="flex gap-1"
                aria-label={`Avaliação: ${t.rating} de 5 estrelas`}
              >
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="size-4 fill-secondary text-secondary"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/90">
                {`"${t.text}"`}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={`Foto de ${t.name}, paciente do Hospital Materday Salvador`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.city}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
