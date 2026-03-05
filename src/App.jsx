// App.jsx — Root component that assembles the full page layout
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import CategoryBar from './components/CategoryBar'
import ListingGrid from './components/ListingGrid'
import Footer from './components/Footer'

// ── HomePage ────────────────────────────────────────────────────────────────
// The primary view: Navbar → Categories → Listings Grid → Footer
const HomePage = () => {
  // Track scroll position to add shadow to Navbar when user scrolls down
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── Sticky top section: Navbar + CategoryBar ── */}
      <div className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-nav' : 'border-b border-airbnb-light-gray/50'}`}>
        <Navbar />
        <CategoryBar />
      </div>

      {/* ── Main content area ── */}
      <main className="flex-1 max-w-[2520px] mx-auto w-full px-4 sm:px-6 md:px-10 xl:px-20 2xl:px-40 pt-6 pb-10">
        <ListingGrid />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}

// ── App ──────────────────────────────────────────────────────────────────────
const App = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    {/* Future routes (room detail, profile, etc.) can be added here */}
    <Route path="*" element={<HomePage />} />
  </Routes>
)

export default App
