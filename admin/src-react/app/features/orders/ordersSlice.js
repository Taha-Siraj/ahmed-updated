import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  total: 0,
  page: 1,
  limit: 20,
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload.orders
      state.total = action.payload.count
    },
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setPage: (state, action) => {
      state.page = action.payload
    },
    setLimit: (state, action) => {
      state.limit = action.payload
    },
    updateOrderInList: (state, action) => {
      const index = state.orders.findIndex((o) => o._id === action.payload._id)
      if (index !== -1) {
        state.orders[index] = action.payload
      }
    },
    reset: (state) => {
      state.orders = []
      state.currentOrder = null
      state.page = 1
      state.limit = 20
      state.total = 0
    },
  },
})

export const {
  setOrders,
  setCurrentOrder,
  setLoading,
  setPage,
  setLimit,
  updateOrderInList,
  reset,
} = ordersSlice.actions

export default ordersSlice.reducer

