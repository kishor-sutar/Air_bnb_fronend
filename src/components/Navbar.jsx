// components/Navbar.jsx — Sticky top navigation bar
// Mirrors Airbnb's three-section layout: Logo | Search Pill | User Menu
import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Search, Globe, Menu, User, X } from 'lucide-react'
import { setSearchQuery, selectSearchQuery } from '../store/listingsSlice'

// ── AirbnbLogo ────────────────────────────────────────────────────────────────
const AirbnbLogo = () => (
  <Link to="/" className="flex items-center gap-1 flex-shrink-0">
    {/* Airbnb's recognisable rausch (red) Bélo symbol */}
    <svg  
      className="text-airbnb-red"
      width="32" height="32" viewBox="0 0 32 32" fill="currentColor"
    >
      <path d="M16 1C10.925 1 7 5.394 7 10.994c0 4.354 2.953 8.354 5.469 11.135a44.505 44.505 0 003.297 3.159c.32.272.703.427 1.234.712.53-.285.913-.44 1.234-.712a44.513 44.513 0 003.297-3.159C23.047 19.348 25 15.348 25 10.994 25 5.394 21.075 1 16 1zm0 28.375c-.53-.285-.913-.44-1.234-.712a44.505 44.505 0 01-3.297-3.159C8.953 22.723 6 18.723 6 14.369c0-5.6 4.034-10.37 9.5-10.37.52 0 1.034.04 1.53.117A9.481 9.481 0 0116 4c5.466 0 9.5 4.77 9.5 10.37 0 4.354-2.953 8.354-5.469 11.135a44.513 44.513 0 01-3.297 3.159c-.32.272-.703.427-1.234.712z"/>
      <path d="M16 8.5a4 4 0 100 8 4 4 0 000-8z"/>
    </svg>
    <span className="text-airbnb-red font-bold text-xl tracking-tight hidden sm:block">airbnb</span>
  </Link>
)

// ── SearchPill ────────────────────────────────────────────────────────────────
// The iconic three-section pill in the center of the Navbar
const SearchPill = ({ onSearch }) => {
  const dispatch = useDispatch()
  const searchQuery = useSelector(selectSearchQuery)
  const [expanded, setExpanded] = useState(false)
  const [localQuery, setLocalQuery] = useState(searchQuery)
  const inputRef = useRef(null)

  // Submit search to Redux
  const handleSearch = () => {
    dispatch(setSearchQuery(localQuery))
    setExpanded(false)
    inputRef.current?.blur()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
    if (e.key === 'Escape') {
      setExpanded(false)
      inputRef.current?.blur()
    }
  }

  const clearSearch = () => {
    setLocalQuery('')
    dispatch(setSearchQuery(''))
    inputRef.current?.focus()
  }

  return (
    <div className="flex-1 max-w-[560px] px-4 hidden md:flex items-center justify-center">
      <div
        className={`
          flex items-center divide-x divide-airbnb-light-gray border border-airbnb-light-gray
          rounded-pill shadow-pill hover:shadow-card transition-all duration-200
          bg-white cursor-pointer
          ${expanded ? 'ring-2 ring-airbnb-dark/10' : ''}
        `}
      >
        {/* ── "Where" section ── */}
        <div className="flex flex-col px-6 py-3 min-w-[140px] flex-1" onClick={() => { setExpanded(true); inputRef.current?.focus() }}>
          <span className="text-xs font-semibold text-airbnb-dark">Where</span>
          <div className="flex items-center gap-1">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search destinations"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setExpanded(true)}
              className="text-sm text-airbnb-gray placeholder:text-airbnb-gray/70 bg-transparent outline-none w-full min-w-0"
            />
            {localQuery && (
              <button onClick={(e) => { e.stopPropagation(); clearSearch() }} className="text-airbnb-gray hover:text-airbnb-dark">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* ── "Check in" section ── */}
        <button className="flex flex-col px-6 py-3 hover:bg-gray-100 rounded-none transition-colors duration-150">
          <span className="text-xs font-semibold text-airbnb-dark">Check in</span>
          <span className="text-sm text-airbnb-gray">Any week</span>
        </button>

        {/* ── "Who" + Search button section ── */}
        <div className="flex items-center gap-2 pl-6 pr-2 py-2">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-airbnb-dark">Who</span>
            <span className="text-sm text-airbnb-gray">Add guests</span>
          </div>
          {/* Search trigger button */}
          <button
            onClick={handleSearch}
            className="flex items-center justify-center w-10 h-10 rounded-pill bg-airbnb-red hover:bg-airbnb-red-hover transition-colors duration-200 flex-shrink-0"
            aria-label="Search"
          >
            <Search size={16} className="text-white" strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── UserMenu ──────────────────────────────────────────────────────────────────
// Globe + hamburger + avatar dropdown on the right side
const UserMenu = () => {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  // Close when clicking outside
  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const menuItems = [
    { label: 'Sign up', bold: true },
    { label: 'Log in', bold: false },
    { label: '──────', bold: false, divider: true },
    { label: 'Airbnb your home', bold: false },
    { label: 'Host an experience', bold: false },
    { label: 'Help Center', bold: false },
  ]

  return (
    <div className="flex items-center gap-2 flex-shrink-0" ref={menuRef}>
      {/* "Airbnb your home" link */}
      <button className="hidden lg:block text-sm font-medium text-airbnb-dark px-4 py-3 rounded-pill hover:bg-gray-100 transition-colors duration-150 whitespace-nowrap">
        Airbnb your home
      </button>

      {/* Globe / Language picker */}
      <button className="p-3 rounded-pill hover:bg-gray-100 transition-colors duration-150" aria-label="Language">
        <Globe size={18} className="text-airbnb-dark" />
      </button>

      {/* Profile dropdown trigger */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={`
            flex items-center gap-2 border border-airbnb-light-gray rounded-pill px-3 py-2
            hover:shadow-md transition-shadow duration-200 bg-white
            ${open ? 'shadow-md' : ''}
          `}
          aria-label="User menu"
        >
          <Menu size={18} className="text-airbnb-dark" />
          {/* User avatar */}
          <div className="w-8 h-8 rounded-full bg-airbnb-gray flex items-center justify-center overflow-hidden">
            <User size={20} className="text-white" />
          </div>
        </button>

        {/* Dropdown menu */}
        {open && (
          <div className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white rounded-2xl shadow-search border border-gray-100 py-2 animate-slide-up z-50">
            {menuItems.map((item, i) =>
              item.divider ? (
                <hr key={i} className="my-2 border-airbnb-light-gray" />
              ) : (
                <button
                  key={i}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors duration-100 ${item.bold ? 'font-semibold text-airbnb-dark' : 'text-airbnb-dark'}`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────────
const Navbar = () => (
  <nav className="px-4 sm:px-6 md:px-10 xl:px-20 py-4 flex items-center justify-between gap-4 bg-white">
    <AirbnbLogo />
    <SearchPill />
    <UserMenu />
  </nav>
)

export default Navbar
