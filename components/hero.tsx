import Image from 'next/image'
import { Phone, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-bg.png"
        alt="Ambiente acolhedor de maternidade no Hospital Materday Salvador, com obstetras prontos para o atendimento humanizado na Bahia"
        width={1440}
        height={720}
        priority
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/90 via-primary/75 to-primary/40"
        aria-hidden="true"
      />

      <div className="container mx-auto flex max-w-6xl flex-col justify-center px-4 pb-20 pt-36 md:min-h-[88vh] md:pt-40">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary/90 px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
            Maternidade humanizada em Salvador, BA
          </span>

          <h1 className="text-balance font-heading text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            Hospital Materday: Cuidado Humanizado para Mães e Bebês em Salvador
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Há mais de 15 anos cuidando da chegada de novas vidas na Bahia.
            Obstetrícia, Pediatria e Ginecologia com tecnologia de ponta e
            atendimento acolhedor em Salvador.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#agendamento"
              className="inline-flex items-center justify-center rounded-full bg-primary-foreground px-8 py-4 text-base font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-accent"
            >
              Agendar Consulta em Salvador
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary-foreground/80 px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10"
            >
              Conheça o Hospital
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-4 text-primary-foreground/90 sm:flex-row sm:items-center sm:gap-8">
            <a
              href="tel:+557130000000"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              (71) 3000-0000
            </a>
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-4" aria-hidden="true" />
              Av. Tancredo Neves, 1000 — Salvador, BA
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
