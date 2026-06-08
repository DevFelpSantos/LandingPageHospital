import { specialties } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'
import { ArrowRight } from 'lucide-react'

export function Specialties() {
  return (
    <section id="especialidades" className="bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-light">
            O que oferecemos
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Nossas Especialidades
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Cuidado completo para cada fase da maternidade em Salvador, da
            primeira consulta de pré-natal ao acompanhamento do seu bebê.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                as="article"
                delay={i * 80}
                className="group rounded-2xl bg-card p-8 shadow-[0_4px_24px_rgba(27,94,138,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(27,94,138,0.15)]"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            )
          })}

          <Reveal
            as="article"
            delay={specialties.length * 80}
            className="flex flex-col justify-center rounded-2xl bg-primary p-8 text-primary-foreground shadow-[0_4px_24px_rgba(27,94,138,0.2)]"
          >
            <h3 className="font-heading text-xl font-bold">
              Conheça nossa equipe médica
            </h3>
            <p className="mt-2 leading-relaxed text-primary-foreground/85">
              Especialistas dedicados ao seu cuidado e ao do seu bebê.
            </p>
            <a
              href="#medicos"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              Ver especialistas
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
