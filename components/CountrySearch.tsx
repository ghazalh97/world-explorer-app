'use client'

import { useState, useEffect } from 'react'
import CountryCard from './CountryCard'

interface Country {
  flags: { svg: string; alt?: string }
  name: { common: string; official: string }
  capital?: string[]
  region: string
  population: number
  cca2: string
}

interface CountrySearchProps {
  initialCountries: Country[]
  showRegionFilter?: boolean
}

export default function CountrySearch({ initialCountries, showRegionFilter = true }: CountrySearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [filteredCountries, setFilteredCountries] = useState(initialCountries)

  // Extract unique regions
  const regions = ['all', ...new Set(initialCountries.map(c => c.region))].sort()

  useEffect(() => {
    let filtered = initialCountries

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.capital?.some(cap => cap.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Filter by region
    if (selectedRegion !== 'all') {
      filtered = filtered.filter(country => country.region === selectedRegion)
    }

    // Sort by population descending
    filtered.sort((a, b) => b.population - a.population)

    setFilteredCountries(filtered)
  }, [searchQuery, selectedRegion, initialCountries])

  return (
    <div className="w-full space-y-6">
      {/* Search and Filter Bar */}
      <div className="space-y-4">
        {/* Search Input */}
        <div>
          <label className="block text-sm font-semibold mb-2">Search Countries</label>
          <input
            type="text"
            placeholder="Search by country name or capital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Region Filter */}
        {showRegionFilter && (
          <div>
            <label className="block text-sm font-semibold mb-2">Filter by Region</label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {regions.map(region => (
                <option key={region} value={region}>
                  {region === 'all' ? 'All Regions' : region}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Results Info */}
      <div className="text-sm text-muted-foreground">
        Found {filteredCountries.length} {filteredCountries.length === 1 ? 'country' : 'countries'}
      </div>

      {/* Country Cards Grid */}
      {filteredCountries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCountries.map(country => (
            <CountryCard key={country.cca2} country={country} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg">No countries found matching your criteria.</p>
          <p className="text-sm">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  )
}
