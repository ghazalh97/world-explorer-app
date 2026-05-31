import Link from 'next/link'
import Image from 'next/image'

interface Country {
  flags: { svg: string; alt?: string }
  name: { common: string; official: string }
  capital?: string[]
  region: string
  population: number
  cca2: string
}

interface CountryCardProps {
  country: Country
}

export default function CountryCard({ country }: CountryCardProps) {
  const capital = country.capital?.[0] || 'N/A'
  const populationFormatted = new Intl.NumberFormat('en-US').format(country.population)

  return (
    <Link href={`/countries/${country.cca2}`}>
      <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer h-full">
        {/* Flag */}
        <div className="relative w-full h-40 bg-muted">
          <Image
            src={country.flags.svg}
            alt={country.flags.alt || `Flag of ${country.name.common}`}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-card-foreground mb-2 line-clamp-1">
            {country.name.common}
          </h3>

          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span className="font-semibold">Capital:</span>
              <span>{capital}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Region:</span>
              <span>{country.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Population:</span>
              <span>{populationFormatted}</span>
            </div>
          </div>

          <button className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-md hover:opacity-90 transition font-semibold">
            View Details
          </button>
        </div>
      </div>
    </Link>
  )
}
