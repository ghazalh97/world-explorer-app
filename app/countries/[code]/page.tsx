import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { sampleCountries } from '@/lib/sample-countries'

interface Country {
  flags: { svg: string; alt?: string }
  name: { common: string; official: string }
  capital?: string[]
  region: string
  subregion?: string
  population: number
  area?: number
  timezones?: string[]
  currencies?: Record<string, { name: string; symbol: string }>
  languages?: Record<string, string>
  cca2: string
  cca3: string
  borders?: string[]
}

async function getCountry(code: string): Promise<Country> {
  // This page fetches fresh data every time. If the external API
  // is unreachable, fall back to the local `sampleCountries` data.
  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`, {
      next: { revalidate: 0 },
    })

    if (!res.ok) {
      throw new Error('Country not found')
    }

    const data = await res.json()
    return data[0]
  } catch (error) {
    console.error('Error fetching country, falling back to sample data:', error)
    const upper = code.toUpperCase()
    const fromSample = sampleCountries.find(
      (c) => c.cca2?.toUpperCase() === upper || c.cca3?.toUpperCase() === upper
    )

    if (fromSample) return fromSample as Country

    // If not found locally, throw the original error so Next.js can handle it
    throw error
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>
}): Promise<Metadata> {
  const { code } = await params
  const country = await getCountry(code)

  return {
    title: `${country.name.common} - World Explorer`,
    description: `Learn about ${country.name.common}: population, capital, region, and more.`,
  }
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const country = await getCountry(code)

  const capital = country.capital?.[0] || 'N/A'
  const populationFormatted = new Intl.NumberFormat('en-US').format(country.population)
  const areaFormatted = country.area ? new Intl.NumberFormat('en-US').format(country.area) : 'N/A'
  const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link href="/countries" className="text-primary hover:underline mb-6 inline-block">
        ← Back to Countries
      </Link>

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Flag */}
        <div className="md:col-span-1">
          <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden shadow-lg">
            <Image
              src={country.flags.svg}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{country.name.common}</h1>
          <p className="text-muted-foreground mb-6">{country.name.official}</p>

          <div className="space-y-3">
            <div className="bg-card rounded-lg p-4">
              <span className="font-semibold text-card-foreground">Region</span>
              <p className="text-muted-foreground">{country.region}{country.subregion ? ` - ${country.subregion}` : ''}</p>
            </div>

            <div className="bg-card rounded-lg p-4">
              <span className="font-semibold text-card-foreground">Capital</span>
              <p className="text-muted-foreground">{capital}</p>
            </div>

            <div className="bg-card rounded-lg p-4">
              <span className="font-semibold text-card-foreground">Country Codes</span>
              <p className="text-muted-foreground">ISO 2: {country.cca2} | ISO 3: {country.cca3}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-card rounded-lg p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-card-foreground">Population & Area</h2>
          <div className="space-y-4">
            <div>
              <span className="font-semibold text-sm text-muted-foreground">Population</span>
              <p className="text-lg">{populationFormatted}</p>
            </div>
            <div>
              <span className="font-semibold text-sm text-muted-foreground">Area</span>
              <p className="text-lg">{areaFormatted} km²</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-card-foreground">Economy & Language</h2>
          <div className="space-y-4">
            <div>
              <span className="font-semibold text-sm text-muted-foreground">Currencies</span>
              <p className="text-lg">{currencies}</p>
            </div>
            <div>
              <span className="font-semibold text-sm text-muted-foreground">Languages</span>
              <p className="text-lg">{languages}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      {(country.timezones || country.borders) && (
        <div className="space-y-6">
          {country.timezones && (
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-card-foreground">Timezones</h2>
              <div className="flex flex-wrap gap-2">
                {country.timezones.map((tz, idx) => (
                  <span key={idx} className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                    {tz}
                  </span>
                ))}
              </div>
            </div>
          )}

          {country.borders && country.borders.length > 0 && (
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-card-foreground">Bordering Countries</h2>
              <p className="text-muted-foreground text-sm mb-3">Country codes: {country.borders.join(', ')}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
