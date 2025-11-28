import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  balance: null,
  transactions: [],
  loading: false,
  total: 0,
}

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setBalance: (state, action) => {
      state.balance = action.payload
    },
    setTransactions: (state, action) => {
      state.transactions = action.payload.transactions
      state.total = action.payload.total
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    reset: (state) => {
      state.balance = null
      state.transactions = []
      state.total = 0
    },
  },
})

export const { setBalance, setTransactions, setLoading, reset } = walletSlice.actions

export default walletSlice.reducer

