import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About - World Explorer',
  description: 'Learn about the World Explorer project and its features',
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">About World Explorer</h1>

      <div className="prose prose-lg space-y-6 text-card-foreground">
        <section className="bg-card rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Project Overview</h2>
          <p>
            World Explorer is a comprehensive web application designed to help users discover and learn about countries around the globe. 
            Built with Next.js and powered by the REST Countries API, this project provides detailed information about 195+ countries and territories.
          </p>
        </section>

        <section className="bg-card rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Features</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>Browse all countries with flag images and basic information</li>
            <li>Search countries by name or capital city</li>
            <li>Filter countries by region (Africa, Americas, Asia, Europe, Oceania)</li>
            <li>View detailed information for each country including population, area, currencies, and languages</li>
            <li>Responsive design that works on desktop and mobile devices</li>
            <li>Fast page loads with Next.js caching strategies</li>
          </ul>
        </section>

        <section className="bg-card rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Technology Stack</h2>
          <div className="grid grid-cols-2 gap-4 text-muted-foreground">
            <div>
              <h3 className="font-semibold mb-2">Frontend</h3>
              <ul className="space-y-1 text-sm">
                <li>• Next.js 16</li>
                <li>• React 19</li>
                <li>• Tailwind CSS</li>
                <li>• TypeScript</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Data & APIs</h3>
              <ul className="space-y-1 text-sm">
                <li>• REST Countries API</li>
                <li>• Static Generation</li>
                <li>• Dynamic Rendering</li>
                <li>• ISR Caching</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-card rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Data Caching Strategy</h2>
          <p className="text-muted-foreground mb-3">
            This project demonstrates both cached and dynamic data fetching:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong>Countries List:</strong> Uses cache: &quot;force-cache&quot; for static rendering and fast page loads</li>
            <li><strong>Country Details:</strong> Uses cache: &quot;no-store&quot; to fetch fresh data every time</li>
            <li><strong>Search Results:</strong> Client-side filtering for instant results without additional API calls</li>
          </ul>
        </section>

        <section className="bg-card rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Data Source</h2>
          <p className="text-muted-foreground">
            All country data is sourced from the{' '}
            <a
              href="https://restcountries.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              REST Countries API
            </a>
            {' '}, which provides comprehensive and accurate information about countries worldwide.
          </p>
        </section>

        <section className="bg-primary text-primary-foreground rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-3">Get Started</h2>
          <p className="mb-4">
            Start exploring countries today! Use the navigation menu to browse all countries, search for a specific nation, or filter by region.
          </p>
          <a href="/countries" className="inline-block bg-primary-foreground text-primary px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition">
            Browse Countries
          </a>
        </section>
      </div>
    </div>
  )
}
