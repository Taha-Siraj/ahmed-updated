import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  stats: {
    totalUsers: 0,
    activeBoxes: 0,
    pendingRequests: 0,
    walletBalance: 0,
  },
  loading: false,
}

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setStats: (state, action) => {
      state.stats = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    reset: (state) => {
      state.stats = {
        totalUsers: 0,
        activeBoxes: 0,
        pendingRequests: 0,
        walletBalance: 0,
      }
    },
  },
})

export const { setStats, setLoading, reset } = analyticsSlice.actions

export default analyticsSlice.reducer

