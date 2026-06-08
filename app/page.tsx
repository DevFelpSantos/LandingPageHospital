import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Specialties } from '@/components/specialties'
import { Differentials } from '@/components/differentials'
import { About } from '@/components/about'
import { Doctors } from '@/components/doctors'
import { Testimonials } from '@/components/testimonials'
import { AppointmentForm } from '@/components/appointment-form'
import { Faq } from '@/components/faq'
import { Footer } from '@/components/footer'
import { WhatsappButton } from '@/components/whatsapp-button'

const hospitalSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  name: 'Hospital Materday Salvador',
  description:
    'Hospital especializado em obstetrícia, pediatria e ginecologia em Salvador, Bahia.',
  url: 'https://www.materday.com.br',
  telephone: '+55-71-3000-0000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Tancredo Neves, 1000',
    addressLocality: 'Salvador',
    addressRegion: 'BA',
    postalCode: '41820-020',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -12.9714,
    longitude: -38.5014,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '07:00',
    closes: '20:00',
  },
  medicalSpecialty: ['Obstetrics', 'Pediatrics', 'Gynecology', 'Neonatology'],
  sameAs: [
    'https://www.instagram.com/materday',
    'https://www.facebook.com/materday',
  ],
}

export default function Page() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo">
        <Hero />
        <Specialties />
        <Differentials />
        <About />
        <Doctors />
        <Testimonials />
        <AppointmentForm />
        <Faq />
      </main>

      <Footer />
      <WhatsappButton />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalSchema) }}
      />
    </>
  )
}
