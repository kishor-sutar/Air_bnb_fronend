// store/listingsSlice.js — Core Redux slice for Airbnb listings
import { createSlice, createSelector } from '@reduxjs/toolkit'

// ── Mock Category Data ────────────────────────────────────────────────────────
// Each category has an id, label, and an emoji/icon key (rendered in CategoryBar)
export const CATEGORIES = [
  { id: 'all',          label: 'All',            icon: '🏠' },
  { id: 'amazing_pools',label: 'Amazing pools',  icon: '🏊' },
  { id: 'beachfront',   label: 'Beachfront',     icon: '🏖️' },
  { id: 'cabins',       label: 'Cabins',         icon: '🪵' },
  { id: 'countryside',  label: 'Countryside',    icon: '🌾' },
  { id: 'trending',     label: 'Trending',       icon: '📈' },
  { id: 'luxe',         label: 'Luxe',           icon: '💎' },
  { id: 'mansions',     label: 'Mansions',       icon: '🏰' },
  { id: 'tiny_homes',   label: 'Tiny homes',     icon: '🏡' },
  { id: 'islands',      label: 'Islands',        icon: '🏝️' },
  { id: 'rooms',        label: 'Rooms',          icon: '🛏️' },
  { id: 'lake',         label: 'Lake',           icon: '⛵' },
]

// ── Mock Listings Data ────────────────────────────────────────────────────────
// Realistic Airbnb-style listing objects
// Image URLs from Unsplash (free, high-quality, no auth needed)
const MOCK_LISTINGS = [
  {
    id: '1',
    title: 'Luxury Villa with Infinity Pool',
    location: 'Ubud, Bali',
    country: 'Indonesia',
    distance: '9,462 miles away',
    dates: 'Dec 1–6',
    price: 285,
    rating: 4.97,
    reviewCount: 312,
    category: 'amazing_pools',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '2',
    title: 'Oceanfront Cabana with Private Beach',
    location: 'Maldives',
    country: 'Maldives',
    distance: '5,891 miles away',
    dates: 'Dec 10–15',
    price: 520,
    rating: 4.99,
    reviewCount: 189,
    category: 'beachfront',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540541338537-1220505e1b5e?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '3',
    title: 'Cosy Pine Log Cabin in the Mountains',
    location: 'Banff, Alberta',
    country: 'Canada',
    distance: '1,243 miles away',
    dates: 'Nov 28 – Dec 3',
    price: 178,
    rating: 4.91,
    reviewCount: 427,
    category: 'cabins',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520984032042-162d526883e0?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '4',
    title: 'Tuscan Farmhouse Amid Rolling Hills',
    location: 'Siena, Tuscany',
    country: 'Italy',
    distance: '5,714 miles away',
    dates: 'Dec 5–10',
    price: 230,
    rating: 4.95,
    reviewCount: 203,
    category: 'countryside',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '5',
    title: 'Glass-Wall Treehouse in the Rainforest',
    location: 'Arenal Volcano, Costa Rica',
    country: 'Costa Rica',
    distance: '3,102 miles away',
    dates: 'Dec 8–13',
    price: 195,
    rating: 4.93,
    reviewCount: 156,
    category: 'trending',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '6',
    title: 'Ultra-Modern Cliffside Estate',
    location: 'Santorini, Cyclades',
    country: 'Greece',
    distance: '5,882 miles away',
    dates: 'Dec 3–8',
    price: 890,
    rating: 4.98,
    reviewCount: 88,
    category: 'luxe',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '7',
    title: 'Historic English Manor House',
    location: 'Cotswolds, England',
    country: 'United Kingdom',
    distance: '5,368 miles away',
    dates: 'Nov 30 – Dec 5',
    price: 640,
    rating: 4.89,
    reviewCount: 72,
    category: 'mansions',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '8',
    title: 'Stylish A-Frame Tiny Home',
    location: 'Asheville, NC',
    country: 'United States',
    distance: '482 miles away',
    dates: 'Dec 12–17',
    price: 119,
    rating: 4.87,
    reviewCount: 531,
    category: 'tiny_homes',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '9',
    title: 'Private Island Retreat',
    location: 'Palawan, Philippines',
    country: 'Philippines',
    distance: '8,723 miles away',
    dates: 'Dec 15–20',
    price: 750,
    rating: 5.0,
    reviewCount: 34,
    category: 'islands',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '10',
    title: 'Chic Studio in the Heart of Paris',
    location: 'Le Marais, Paris',
    country: 'France',
    distance: '5,837 miles away',
    dates: 'Dec 6–11',
    price: 142,
    rating: 4.82,
    reviewCount: 694,
    category: 'rooms',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '11',
    title: 'Floating Boathouse on Lake Geneva',
    location: 'Montreux, Switzerland',
    country: 'Switzerland',
    distance: '5,640 miles away',
    dates: 'Dec 2–7',
    price: 310,
    rating: 4.94,
    reviewCount: 118,
    category: 'lake',
    isFavorite: false,
    isGuestFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '12',
    title: 'Bohemian Desert Retreat with Pool',
    location: 'Joshua Tree, CA',
    country: 'United States',
    distance: '381 miles away',
    dates: 'Dec 9–14',
    price: 265,
    rating: 4.92,
    reviewCount: 267,
    category: 'amazing_pools',
    isFavorite: false,
    isGuestFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1553653924-39b70295f8da?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop',
    ],
  },
]

// ── Slice Definition ──────────────────────────────────────────────────────────
const listingsSlice = createSlice({
  name: 'listings',
  initialState: {
    allListings: MOCK_LISTINGS,        // Source of truth — never mutated by filters
    selectedCategory: 'all',           // Currently active category tab
    searchQuery: '',                   // Search term from the Navbar search bar
    favorites: [],                     // Array of listing IDs the user has favorited
  },
  reducers: {
    // Set the active category tab
    setCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    // Update the search query string
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    // Toggle a listing's favorite status
    toggleFavorite: (state, action) => {
      const listingId = action.payload
      const listing = state.allListings.find(l => l.id === listingId)
      if (listing) {
        listing.isFavorite = !listing.isFavorite
      }
      // Sync favorites array
      if (state.favorites.includes(listingId)) {
        state.favorites = state.favorites.filter(id => id !== listingId)
      } else {
        state.favorites.push(listingId)
      }
    },
  },
})

export const { setCategory, setSearchQuery, toggleFavorite } = listingsSlice.actions
export default listingsSlice.reducer

// ── Selectors ─────────────────────────────────────────────────────────────────
// Memoised selector using createSelector — recalculates only when inputs change
export const selectFilteredListings = createSelector(
  [(state) => state.listings.allListings,
   (state) => state.listings.selectedCategory,
   (state) => state.listings.searchQuery],
  (allListings, selectedCategory, searchQuery) => {
    let filtered = allListings

    // Filter by category (skip if 'all')
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(l => l.category === selectedCategory)
    }

    // Filter by search query (searches location, title, country)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(l =>
        l.location.toLowerCase().includes(q) ||
        l.title.toLowerCase().includes(q) ||
        l.country.toLowerCase().includes(q)
      )
    }

    return filtered
  }
)

export const selectSelectedCategory = (state) => state.listings.selectedCategory
export const selectSearchQuery = (state) => state.listings.searchQuery