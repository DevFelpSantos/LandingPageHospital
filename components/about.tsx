import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Target, Eye, Heart } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Missão',
    text: 'Transformar o nascimento em uma experiência segura, humanizada e inesquecível.',
  },
  {
    icon: Eye,
    title: 'Visão',
    text: 'Ser referência em medicina materno-infantil humanizada na Bahia.',
  },
  {
    icon: Heart,
    title: 'Valores',
    text: 'Acolhimento, segurança, ética e respeito a cada família que cuidamos.',
  },
]

export function About() {
  return (
    <section
      id="sobre"
      className="bg-[color:var(--accent)] py-20 lg:py-28"
    >
      <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-light">
            Sobre o Hospital Materday
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Cuidado que começa muito antes do primeiro choro
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            O Hospital Materday nasceu em Salvador com um propósito claro:
            transformar o nascimento numa experiência segura, humanizada e
            inesquecível.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Nossa equipe multidisciplinar de especialistas em obstetrícia,
            neonatologia e pediatria está preparada para cuidar de você e do seu
            bebê com toda a dedicação que essa fase merece. Localizado no coração
            de Salvador, Bahia, o Materday alia estrutura hospitalar completa ao
            calor humano que toda mãe precisa.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div
                  key={v.title}
                  className="rounded-xl bg-card p-5 shadow-[0_4px_24px_rgba(27,94,138,0.08)]"
                >
                  <Icon
                    className="size-6 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-heading text-lg font-bold text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(27,94,138,0.18)]">
            <Image
              src="/images/sobre-equipe.png"
              alt="Equipe médica multidisciplinar do Hospital Materday Salvador, especialistas em obstetrícia e pediatria na Bahia"
              width={720}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
