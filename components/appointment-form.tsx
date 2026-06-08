'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { specialties, WHATSAPP_URL } from '@/lib/site-data'

type Errors = Record<string, string>

const horarios = [
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
]

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits.replace(/(\d{0,2})/, '($1')
  if (digits.length <= 7)
    return digits.replace(/(\d{2})(\d{0,5})/, '($1) $2')
  return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
}

export function AppointmentForm() {
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [open, setOpen] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    if (!open) return
    closeBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const next: Errors = {}

    if (!(data.get('nome') as string)?.trim())
      next.nome = 'Campo obrigatório'

    const email = (data.get('email') as string)?.trim()
    if (!email) next.email = 'Campo obrigatório'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = 'Insira um e-mail válido'

    const phoneDigits = phone.replace(/\D/g, '')
    if (!phoneDigits) next.telefone = 'Campo obrigatório'
    else if (phoneDigits.length < 10)
      next.telefone = 'Insira um telefone válido'

    if (!(data.get('especialidade') as string))
      next.especialidade = 'Selecione uma especialidade'

    const date = data.get('data') as string
    if (!date) next.data = 'Campo obrigatório'
    else if (date < today) next.data = 'Selecione uma data futura'

    if (!(data.get('horario') as string))
      next.horario = 'Selecione um horário'

    return next
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setOpen(true)
      form.reset()
      setPhone('')
    }
  }

  const inputBase =
    'w-full rounded-lg border bg-background px-4 py-3 text-foreground transition-colors focus:outline-none focus:ring-4 focus:ring-primary/15'

  function fieldClass(name: string) {
    return `${inputBase} ${
      errors[name]
        ? 'border-destructive focus:border-destructive'
        : 'border-input focus:border-primary'
    }`
  }

  return (
    <section id="agendamento" className="bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-light">
            Agendamento online
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Agende sua Consulta em Salvador
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Preencha os dados abaixo e nossa equipe entrará em contato em até 2
            horas úteis para confirmar seu horário.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-3xl bg-card p-6 shadow-[0_12px_48px_rgba(27,94,138,0.12)] sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="nome"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Nome completo
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                placeholder="Seu nome completo"
                className={fieldClass('nome')}
                aria-invalid={!!errors.nome}
                aria-describedby={errors.nome ? 'err-nome' : undefined}
              />
              {errors.nome && (
                <p
                  id="err-nome"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.nome}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="telefone"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Telefone
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
                className={fieldClass('telefone')}
                aria-invalid={!!errors.telefone}
                aria-describedby={errors.telefone ? 'err-telefone' : undefined}
              />
              {errors.telefone && (
                <p
                  id="err-telefone"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.telefone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@email.com"
                className={fieldClass('email')}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && (
                <p
                  id="err-email"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="especialidade"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Especialidade
              </label>
              <select
                id="especialidade"
                name="especialidade"
                defaultValue=""
                className={fieldClass('especialidade')}
                aria-invalid={!!errors.especialidade}
                aria-describedby={
                  errors.especialidade ? 'err-especialidade' : undefined
                }
              >
                <option value="" disabled>
                  Selecione
                </option>
                {specialties.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
              {errors.especialidade && (
                <p
                  id="err-especialidade"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.especialidade}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="data"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Data preferida
              </label>
              <input
                id="data"
                name="data"
                type="date"
                min={today}
                className={fieldClass('data')}
                aria-invalid={!!errors.data}
                aria-describedby={errors.data ? 'err-data' : undefined}
              />
              {errors.data && (
                <p
                  id="err-data"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.data}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="horario"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Horário
              </label>
              <select
                id="horario"
                name="horario"
                defaultValue=""
                className={fieldClass('horario')}
                aria-invalid={!!errors.horario}
                aria-describedby={errors.horario ? 'err-horario' : undefined}
              >
                <option value="" disabled>
                  Selecione
                </option>
                {horarios.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
              {errors.horario && (
                <p
                  id="err-horario"
                  aria-live="polite"
                  className="mt-1 text-sm text-destructive"
                >
                  {errors.horario}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="mensagem"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Mensagem{' '}
                <span className="font-normal text-muted-foreground">
                  (opcional)
                </span>
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={3}
                placeholder="Conte-nos como podemos ajudar"
                className={`${inputBase} border-input focus:border-primary`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-light"
          >
            Confirmar Agendamento
          </button>
        </form>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl bg-card p-8 text-center shadow-2xl">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="size-9" aria-hidden="true" />
            </span>
            <h3
              id="modal-title"
              className="mt-5 font-heading text-2xl font-bold text-foreground"
            >
              Agendamento Recebido com Sucesso!
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Obrigada! Em breve nossa equipe do Hospital Materday Salvador
              entrará em contato para confirmar sua consulta. Qualquer dúvida,
              fale conosco pelo WhatsApp.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
              >
                Falar pelo WhatsApp
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-light"
              >
                Fechar
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute right-6 top-6 text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
