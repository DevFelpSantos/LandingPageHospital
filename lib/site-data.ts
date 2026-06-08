import type { LucideIcon } from 'lucide-react'
import {
  Baby,
  HeartPulse,
  Stethoscope,
  Flower2,
  Ambulance,
} from 'lucide-react'

export type Specialty = {
  icon: LucideIcon
  title: string
  description: string
}

export const specialties: Specialty[] = [
  {
    icon: Baby,
    title: 'Obstetrícia',
    description:
      'Pré-natal completo e parto humanizado em Salvador com acompanhamento médico contínuo.',
  },
  {
    icon: HeartPulse,
    title: 'Neonatologia',
    description:
      'UTI neonatal equipada e equipe especializada no cuidado dos primeiros dias de vida.',
  },
  {
    icon: Flower2,
    title: 'Ginecologia',
    description:
      'Saúde da mulher em todas as fases, com exames preventivos e acompanhamento personalizado.',
  },
  {
    icon: Stethoscope,
    title: 'Pediatria',
    description:
      'Consultas, vacinação e acompanhamento do desenvolvimento infantil até os 14 anos.',
  },
  {
    icon: Ambulance,
    title: 'Urgência Obstétrica',
    description:
      'Atendimento 24h para gestantes em Salvador com estrutura completa para emergências.',
  },
]

export type Stat = {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

export const stats: Stat[] = [
  { value: 15, label: 'Anos de experiência', suffix: '' },
  { value: 3000, prefix: '+', label: 'Bebês nascidos' },
  { value: 98, suffix: '%', label: 'De satisfação' },
  { value: 24, suffix: 'h', label: 'Urgência obstétrica' },
]

export type Doctor = {
  name: string
  crm: string
  specialty: string
  image: string
}

export const doctors: Doctor[] = [
  {
    name: 'Dra. Helena Andrade',
    crm: 'CRM-BA 12345',
    specialty: 'Obstetrícia',
    image: '/images/medico-1.png',
  },
  {
    name: 'Dr. Ricardo Menezes',
    crm: 'CRM-BA 23456',
    specialty: 'Pediatria',
    image: '/images/medico-2.png',
  },
  {
    name: 'Dra. Camila Souza',
    crm: 'CRM-BA 34567',
    specialty: 'Ginecologia',
    image: '/images/medico-3.png',
  },
  {
    name: 'Dra. Fernanda Lima',
    crm: 'CRM-BA 45678',
    specialty: 'Neonatologia',
    image: '/images/medico-4.png',
  },
]

export type Testimonial = {
  name: string
  city: string
  text: string
  rating: number
  image: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Mariana Ribeiro',
    city: 'Salvador, BA',
    text: 'Tive meu parto no Materday e foi a experiência mais segura e acolhedora que eu poderia imaginar. A equipe cuidou de mim e do meu bebê com tanto carinho.',
    rating: 5,
    image: '/images/paciente-1.png',
  },
  {
    name: 'Juliana Costa',
    city: 'Lauro de Freitas, BA',
    text: 'O acompanhamento pré-natal foi impecável. Me senti amparada do início ao fim. Recomendo o Materday para todas as gestantes de Salvador.',
    rating: 5,
    image: '/images/paciente-2.png',
  },
  {
    name: 'Patrícia Almeida',
    city: 'Salvador, BA',
    text: 'A UTI neonatal salvou a vida da minha filha. Profissionais excepcionais e uma estrutura de primeiro mundo aqui na Bahia. Serei eternamente grata.',
    rating: 5,
    image: '/images/paciente-3.png',
  },
]

export type FaqItem = {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: 'Como agendar uma consulta no Hospital Materday em Salvador?',
    answer:
      'Você pode agendar pelo formulário desta página, pelo WhatsApp ou pelo telefone. Nossa equipe entra em contato para confirmar o melhor horário.',
  },
  {
    question: 'Quais convênios são aceitos no Materday?',
    answer:
      'Aceitamos os principais convênios de saúde da Bahia, além de atendimento particular. Consulte nossa equipe para verificar o seu plano.',
  },
  {
    question: 'O hospital realiza partos humanizados?',
    answer:
      'Sim. Oferecemos plano de parto personalizado, sala de pré-parto e acompanhante durante todo o processo do nascimento.',
  },
  {
    question: 'Há UTI neonatal disponível?',
    answer:
      'Sim, contamos com UTI neonatal de alto nível, com equipamentos modernos e equipe especializada disponível 24 horas.',
  },
  {
    question: 'Qual o horário de funcionamento das consultas?',
    answer:
      'As consultas acontecem de segunda a sábado, das 7h às 20h. Já o atendimento de urgência obstétrica funciona 24 horas por dia.',
  },
  {
    question: 'Onde o hospital está localizado em Salvador?',
    answer:
      'Estamos localizados na Av. Tancredo Neves, 1000 — Caminho das Árvores, Salvador-BA, com fácil acesso e estacionamento.',
  },
]

export const navLinks = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Médicos', href: '#medicos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
]

export const WHATSAPP_URL =
  'https://wa.me/5571300000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20no%20Materday%20Salvador.'
