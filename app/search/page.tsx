import type { Metadata } from 'next'
import CountrySearch from '@/components/CountrySearch'
import { sampleCountries } from '@/lib/sample-countries'

export const metadata: Metadata = {
  title: 'Search - World Explorer',
  description: 'Search countries by name, capital, or region',
}

interface Country {
  flags: { svg: string; alt?: string }
  name: { common: string; official: string }
  capital?: string[]
  region: string
  population: number
  cca2: string
}

async function getCountries() {
  try {
    const res = await fetch('https://restcountries.com/v3.1/all', {
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      throw new Error('Failed to fetch countries')
    }

    const data = await res.json()
    return data as Country[]
  } catch (error) {
    console.error('Error fetching countries, using sample data:', error)
    return sampleCountries as Country[]
  }
}

export default async function SearchPage() {
  const countries = await getCountries()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-2">Search Countries</h1>
      <p className="text-muted-foreground mb-8">
        Find countries by name, capital, or region. Use the filters below to narrow down your search.
      </p>

      <CountrySearch initialCountries={countries} showRegionFilter={true} />
    </div>
  )
}
