'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl hover:opacity-80 transition">
            🌍 World Explorer
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="hover:opacity-80 transition">
              Home
            </Link>
            <Link href="/countries" className="hover:opacity-80 transition">
              Countries
            </Link>
            <Link href="/search" className="hover:opacity-80 transition">
              Search
            </Link>
            <Link href="/about" className="hover:opacity-80 transition">
              About
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 hover:opacity-80 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/countries"
              className="block py-2 hover:opacity-80 transition"
              onClick={() => setIsOpen(false)}
            >
              Countries
            </Link>
            <Link
              href="/search"
              className="block py-2 hover:opacity-80 transition"
              onClick={() => setIsOpen(false)}
            >
              Search
            </Link>
            <Link
              href="/about"
              className="block py-2 hover:opacity-80 transition"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
