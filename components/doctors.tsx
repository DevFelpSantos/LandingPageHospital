import Image from 'next/image'
import { doctors } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function Doctors() {
  return (
    <section id="medicos" className="bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-light">
            Quem cuida de você
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Nossa Equipe Médica
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Especialistas experientes e dedicados ao cuidado materno-infantil em
            Salvador.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doc, i) => (
            <Reveal
              key={doc.name}
              as="article"
              delay={i * 80}
              className="group rounded-2xl bg-card p-6 text-center shadow-[0_4px_24px_rgba(27,94,138,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(27,94,138,0.15)]"
            >
              <div className="mx-auto size-28 overflow-hidden rounded-full ring-4 ring-accent">
                <Image
                  src={doc.image}
                  alt={`${doc.name}, especialista em ${doc.specialty} no Hospital Materday Salvador`}
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                {doc.name}
              </h3>
              <p className="text-sm font-medium text-primary-light">
                {doc.specialty}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{doc.crm}</p>
              <a
                href="#agendamento"
                className="mt-4 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Ver perfil
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
