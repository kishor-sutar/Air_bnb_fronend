// components/ListingCard.jsx — Individual property listing card
// Mirrors Airbnb's card design: image carousel + heart + info rows
import { useState, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { toggleFavorite } from '../store/listingsSlice'

// ── ImageCarousel ─────────────────────────────────────────────────────────────
// Minimal image carousel with prev/next dots and arrow buttons
const ImageCarousel = ({ images, title, isGuestFavorite }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showArrows, setShowArrows] = useState(false)

  const prev = useCallback((e) => {
    e.stopPropagation()
    setCurrentIndex((i) => (i - 1 + images.length) % images.length)
  }, [images.length])

  const next = useCallback((e) => {
    e.stopPropagation()
    setCurrentIndex((i) => (i + 1) % images.length)
  }, [images.length])

  return (
    <div
      className="relative w-full aspect-square rounded-xl overflow-hidden bg-airbnb-bg-gray"
      onMouseEnter={() => setShowArrows(true)}
      onMouseLeave={() => setShowArrows(false)}
    >
      {/* ── Images ── */}
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} — photo ${i + 1}`}
          className={`
            absolute inset-0 w-full h-full object-cover transition-opacity duration-300
            ${i === currentIndex ? 'opacity-100' : 'opacity-0'}
          `}
          loading="lazy"
          draggable={false}
        />
      ))}

      {/* ── "Guest Favourite" badge ── */}
      {isGuestFavorite && (
        <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1 text-xs font-semibold text-airbnb-dark shadow-sm z-10">
          Guest favourite
        </div>
      )}

      {/* ── Prev arrow ── */}
      {images.length > 1 && showArrows && currentIndex > 0 && (
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-pill transition-all duration-150"
          aria-label="Previous photo"
        >
          <ChevronLeft size={14} strokeWidth={2.5} />
        </button>
      )}

      {/* ── Next arrow ── */}
      {images.length > 1 && showArrows && currentIndex < images.length - 1 && (
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-pill transition-all duration-150"
          aria-label="Next photo"
        >
          <ChevronRight size={14} strokeWidth={2.5} />
        </button>
      )}

      {/* ── Dot indicators ── */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(i) }}
              className={`rounded-full transition-all duration-200 ${
                i === currentIndex
                  ? 'w-2 h-2 bg-white'
                  : 'w-1.5 h-1.5 bg-white/60'
              }`}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// ── HeartButton ───────────────────────────────────────────────────────────────
// Toggleable heart/favorite button in the top-right of the card image
const HeartButton = ({ listingId, isFavorite }) => {
  const dispatch = useDispatch()
  const [animating, setAnimating] = useState(false)

  const handleClick = (e) => {
    e.stopPropagation()
    setAnimating(true)
    dispatch(toggleFavorite(listingId))
    setTimeout(() => setAnimating(false), 300)
  }

  return (
    <button
      onClick={handleClick}
      className={`
        absolute top-3 right-3 z-10 transition-transform duration-200
        ${animating ? 'scale-125' : 'scale-100'}
      `}
      aria-label={isFavorite ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <Heart
        size={24}
        className={`drop-shadow-sm transition-colors duration-200 ${
          isFavorite
            ? 'fill-airbnb-red text-airbnb-red'
            : 'fill-black/30 text-white'
        }`}
      />
    </button>
  )
}

// ── ListingCard ───────────────────────────────────────────────────────────────
const ListingCard = ({ listing }) => {
  const {
    id, title, location, distance, dates, price,
    rating, reviewCount, images, isFavorite, isGuestFavorite,
  } = listing

  return (
    <article className="group cursor-pointer animate-fade-in" aria-label={title}>
      {/* ── Image area ── */}
      <div className="relative">
        <ImageCarousel images={images} title={title} isGuestFavorite={isGuestFavorite} />
        <HeartButton listingId={id} isFavorite={isFavorite} />
      </div>

      {/* ── Card info section ── */}
      <div className="mt-3 space-y-1">

        {/* ── Row 1: Location + Rating ── */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-airbnb-dark truncate">{location}</h2>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={12} className="fill-airbnb-dark text-airbnb-dark" />
            <span className="text-sm font-medium text-airbnb-dark">{rating}</span>
            {reviewCount && (
              <span className="text-sm text-airbnb-gray">({reviewCount})</span>
            )}
          </div>
        </div>

        {/* ── Row 2: Title / Distance ── */}
        <p className="text-sm text-airbnb-gray truncate">{distance}</p>

        {/* ── Row 3: Dates ── */}
        <p className="text-sm text-airbnb-gray">{dates}</p>

        {/* ── Row 4: Price ── */}
        <p className="text-sm text-airbnb-dark">
          <span className="font-semibold">₹{(price * 83).toLocaleString('en-IN')}</span>
          <span className="font-normal text-airbnb-gray"> night</span>
        </p>
      </div>
    </article>
  )
}

export default ListingCard
