import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  users: [],
  currentUser: null,
  loading: false,
  total: 0,
  page: 1,
  limit: 20,
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload.users
      state.total = action.payload.count
    },
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload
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
    updateUserInList: (state, action) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id)
      if (index !== -1) {
        state.users[index] = action.payload
      }
    },
    reset: (state) => {
      state.users = []
      state.currentUser = null
      state.page = 1
      state.limit = 20
      state.total = 0
    },
  },
})

export const {
  setUsers,
  setCurrentUser,
  setLoading,
  setPage,
  setLimit,
  updateUserInList,
  reset,
} = usersSlice.actions

export default usersSlice.reducer

