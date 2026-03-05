// components/CategoryBar.jsx — Horizontally scrollable category filter bar
// Each tab dispatches setCategory to Redux, which triggers listing re-filtering
import { useRef, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'
import { setCategory, selectSelectedCategory, CATEGORIES } from '../store/listingsSlice'

// ── Icon map — maps category id to a Lucide icon or emoji icon component ──────
// We use large emoji icons here (like real Airbnb) for visual fidelity
const CategoryIcon = ({ icon, label }) => (
  <div className="flex flex-col items-center gap-2 min-w-[56px]">
    <span className="text-2xl" role="img" aria-label={label}>{icon}</span>
    <span className="text-xs font-medium text-center whitespace-nowrap">{label}</span>
  </div>
)

// ── CategoryBar ───────────────────────────────────────────────────────────────
const CategoryBar = () => {
  const dispatch = useDispatch()
  const selectedCategory = useSelector(selectSelectedCategory)
  const scrollRef = useRef(null)

  // Track whether we can scroll left/right to show/hide chevron buttons
  const [canScrollLeft, setCanScrollLeft]   = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Update chevron visibility on scroll or resize
  const updateScrollButtons = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateScrollButtons()
    el.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)
    return () => {
      el.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [])

  // Smooth scroll the category strip left or right
  const scroll = (direction) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: direction === 'right' ? 300 : -300, behavior: 'smooth' })
  }

  return (
    <div className="border-t border-airbnb-light-gray/60 bg-white">
      <div className="max-w-[2520px] mx-auto px-4 sm:px-6 md:px-10 xl:px-20 2xl:px-40 relative">
        <div className="flex items-center gap-2">
          {/* ── Left scroll chevron ── */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-4 sm:left-6 md:left-10 xl:left-20 z-10 flex items-center justify-center
                         w-8 h-8 rounded-full bg-white border border-airbnb-light-gray shadow-pill
                         hover:shadow-card transition-shadow duration-150"
              aria-label="Scroll left"
            >
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>
          )}

          {/* ── Scrollable category list ── */}
          <div
            ref={scrollRef}
            className="flex items-center gap-6 overflow-x-auto scrollbar-hide py-4 flex-1"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => dispatch(setCategory(cat.id))}
                  className={`
                    flex flex-col items-center gap-2 pb-2 border-b-2 transition-all duration-150
                    whitespace-nowrap opacity-100 hover:opacity-100 flex-shrink-0
                    ${isActive
                      ? 'border-airbnb-dark text-airbnb-dark'
                      : 'border-transparent text-airbnb-gray hover:text-airbnb-dark hover:border-airbnb-light-gray'
                    }
                  `}
                  style={{ scrollSnapAlign: 'start' }}
                  aria-pressed={isActive}
                  aria-label={`Filter by ${cat.label}`}
                >
                  <span className="text-2xl" role="img" aria-label={cat.label}>{cat.icon}</span>
                  <span className="text-xs font-medium">{cat.label}</span>
                </button>
              )
            })}
          </div>

          {/* ── Right scroll chevron ── */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-[120px] z-10 flex items-center justify-center
                         w-8 h-8 rounded-full bg-white border border-airbnb-light-gray shadow-pill
                         hover:shadow-card transition-shadow duration-150"
              aria-label="Scroll right"
            >
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          )}

          {/* ── Filters button ── */}
          <div className="flex-shrink-0 pl-2 border-l border-airbnb-light-gray ml-2">
            <button className="flex items-center gap-2 border border-airbnb-light-gray rounded-xl px-4 py-3
                               text-sm font-medium text-airbnb-dark hover:border-airbnb-dark
                               transition-colors duration-150 whitespace-nowrap">
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryBar
