'use client'

import { useEffect, useRef, useState } from 'react'
import { stats } from '@/lib/site-data'

function useCountUp(target: number, start: boolean, duration = 1500) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    let frame = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, duration])

  return value
}

function StatItem({
  stat,
  start,
}: {
  stat: (typeof stats)[number]
  start: boolean
}) {
  const value = useCountUp(stat.value, start)
  const formatted = value.toLocaleString('pt-BR')

  return (
    <div className="text-center">
      <p className="font-heading text-4xl font-bold text-primary-foreground sm:text-5xl">
        {stat.prefix}
        {formatted}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-primary-foreground/80">
        {stat.label}
      </p>
    </div>
  )
}

export function Differentials() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="diferenciais"
      ref={sectionRef}
      className="bg-primary py-20 lg:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-bold text-primary-foreground sm:text-4xl">
            Por que Escolher o Materday?
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/85">
            Tecnologia de ponta, equipe especializada e uma estrutura
            verdadeiramente humanizada — tudo no coração de Salvador.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} start={started} />
          ))}
        </div>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            'Único hospital em Salvador com suíte de parto humanizado premium',
            'Equipe de obstetras com experiência em partos de alto risco',
            'Estrutura completa: do pré-natal ao berçário',
            'Tecnologia 4D de ultrassonografia disponível em Salvador',
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl bg-primary-foreground/10 p-4 text-primary-foreground/95"
            >
              <span
                className="mt-1 size-2 shrink-0 rounded-full bg-secondary"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
