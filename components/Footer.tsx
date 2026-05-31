export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-secondary-foreground mt-16 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-2">World Explorer</h3>
            <p className="text-sm opacity-75">
              Discover countries around the world with detailed information about populations, capitals, regions, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <ul className="text-sm space-y-1 opacity-75">
              <li><a href="/" className="hover:opacity-100 transition">Home</a></li>
              <li><a href="/countries" className="hover:opacity-100 transition">Countries</a></li>
              <li><a href="/search" className="hover:opacity-100 transition">Search</a></li>
              <li><a href="/about" className="hover:opacity-100 transition">About</a></li>
            </ul>
          </div>

          {/* Data Source */}
          <div>
            <h3 className="font-bold text-lg mb-2">Data Source</h3>
            <p className="text-sm opacity-75">
              Country data provided by{' '}
              <a
                href="https://restcountries.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition underline"
              >
                REST Countries API
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-current/20 pt-4 text-center text-sm opacity-75">
          <p>&copy; {currentYear} World Explorer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
