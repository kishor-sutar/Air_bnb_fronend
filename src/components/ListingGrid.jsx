// components/ListingGrid.jsx — Responsive grid of listing cards
// Connects to Redux to get the filtered listings array
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { SearchX } from 'lucide-react'
import ListingCard from './ListingCard'
import { selectFilteredListings, selectSelectedCategory, selectSearchQuery } from '../store/listingsSlice'

// ── EmptyState ────────────────────────────────────────────────────────────────
// Shown when no listings match the current filter/search combination
const EmptyState = ({ category, searchQuery }) => (
  <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
    <div className="w-16 h-16 bg-airbnb-bg-gray rounded-full flex items-center justify-center mb-6">
      <SearchX size={28} className="text-airbnb-gray" />
    </div>
    <h3 className="text-xl font-semibold text-airbnb-dark mb-2">No exact matches</h3>
    <p className="text-airbnb-gray max-w-sm">
      {searchQuery
        ? `No listings found for "${searchQuery}". Try a different search.`
        : `No listings found in the ${category} category. Try a different category.`
      }
    </p>
  </div>
)

// ── SkeletonCard ──────────────────────────────────────────────────────────────
// Loading placeholder that mimics the card shape (shown during hypothetical fetch)
const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="aspect-square rounded-xl bg-airbnb-light-gray mb-3" />
    <div className="space-y-2">
      <div className="h-4 bg-airbnb-light-gray rounded w-3/4" />
      <div className="h-4 bg-airbnb-light-gray rounded w-1/2" />
      <div className="h-4 bg-airbnb-light-gray rounded w-2/3" />
      <div className="h-4 bg-airbnb-light-gray rounded w-1/3" />
    </div>
  </div>
)

// ── ListingGrid ───────────────────────────────────────────────────────────────
const ListingGrid = () => {
  // Pull filtered listings and current filter state from Redux
  const filteredListings   = useSelector(selectFilteredListings)
  const selectedCategory   = useSelector(selectSelectedCategory)
  const searchQuery        = useSelector(selectSearchQuery)

  // Memoize the result label text to avoid recomputation on unrelated renders
  const resultLabel = useMemo(() => {
    if (filteredListings.length === 0) return null
    const count = filteredListings.length
    if (searchQuery) return `${count} stay${count !== 1 ? 's' : ''} for "${searchQuery}"`
    return null
  }, [filteredListings.length, searchQuery])

  return (
    <section>
      {/* ── Optional result count label ── */}
      {resultLabel && (
        <p className="text-sm text-airbnb-gray mb-6 animate-fade-in">
          {resultLabel}
        </p>
      )}

      {/* ── Responsive grid ──
          1 col  → mobile (< 640px)
          2 cols → tablet (≥ 640px)
          3 cols → md    (≥ 768px)
          4 cols → lg    (≥ 1024px)
          5 cols → xl    (≥ 1280px)
          6 cols → 2xl   (≥ 1536px)
      ── */}
      <div
        className="
          grid gap-x-5 gap-y-10
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
          2xl:grid-cols-6
        "
      >
        {filteredListings.length === 0 ? (
          <EmptyState category={selectedCategory} searchQuery={searchQuery} />
        ) : (
          filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        )}
      </div>
    </section>
  )
}

export default ListingGrid
