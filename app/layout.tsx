import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title:
    'Hospital Materday Salvador | Obstetrícia, Pediatria e Agendamento Online',
  description:
    'O Hospital Materday em Salvador oferece atendimento humanizado em obstetrícia, pediatria e ginecologia. Agende sua consulta com especialistas na Bahia.',
  keywords: [
    'hospital em Salvador',
    'clínica obstétrica Salvador',
    'agendamento médico Salvador BA',
    'pediatria Salvador',
    'ginecologia Salvador Bahia',
  ],
  authors: [{ name: 'Hospital Materday Salvador' }],
  robots: 'index, follow',
  alternates: {
    canonical: 'https://www.materday.com.br/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.materday.com.br/',
    title: 'Hospital Materday Salvador | Cuidado Humanizado para Mães e Bebês',
    description:
      'Agende sua consulta no Hospital Materday em Salvador. Obstetrícia, Pediatria, Ginecologia e Neonatologia com atendimento humanizado na Bahia.',
    locale: 'pt_BR',
    siteName: 'Hospital Materday Salvador',
    images: ['/images/hero-bg.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hospital Materday Salvador | Cuidado Humanizado para Mães e Bebês',
    description:
      'Agende sua consulta no Hospital Materday em Salvador. Obstetrícia, Pediatria, Ginecologia e Neonatologia.',
    images: ['/images/hero-bg.png'],
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1B5E8A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${dmSans.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
