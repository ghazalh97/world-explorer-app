import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4">
          Explore the World
        </h1>
        <p className="text-xl text-muted-foreground mb-8 text-pretty">
          Discover fascinating information about countries, their capitals, populations, and regions.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/countries">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Browse Countries
            </button>
          </Link>
          <Link href="/search">
            <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Search Now
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-card rounded-lg p-6 shadow-md">
          <div className="text-4xl mb-3">🌍</div>
          <h2 className="font-bold text-lg mb-2">Comprehensive Data</h2>
          <p className="text-muted-foreground">
            Access detailed information about all countries including capitals, populations, and regions.
          </p>
        </div>

        <div className="bg-card rounded-lg p-6 shadow-md">
          <div className="text-4xl mb-3">🔍</div>
          <h2 className="font-bold text-lg mb-2">Easy Search</h2>
          <p className="text-muted-foreground">
            Quickly find countries by name, capital, or region with our powerful search and filter tools.
          </p>
        </div>

        <div className="bg-card rounded-lg p-6 shadow-md">
          <div className="text-4xl mb-3">🎌</div>
          <h2 className="font-bold text-lg mb-2">Country Flags</h2>
          <p className="text-muted-foreground">
            View official country flags alongside comprehensive details for visual identification.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary text-primary-foreground rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Global Coverage</h2>
        <p className="text-lg mb-6">
          Explore data from 195+ countries and territories worldwide. All data is kept up-to-date and sourced from reliable APIs.
        </p>
        <Link href="/countries">
          <button className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  )
}
