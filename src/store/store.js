// store/store.js — Redux store configuration
// Uses Redux Toolkit's configureStore for sane defaults (redux-thunk, devtools)
import { configureStore } from '@reduxjs/toolkit'
import listingsReducer from './listingsSlice'

export const store = configureStore({
  reducer: {
    // 'listings' key maps to the listingsSlice reducer
    listings: listingsReducer,
  },
  // RTK automatically sets up Redux DevTools in development
  devTools: import.meta.env.DEV,
})

// Infer RootState and AppDispatch types (useful if migrating to TypeScript)
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch