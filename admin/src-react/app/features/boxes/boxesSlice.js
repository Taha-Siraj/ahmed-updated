import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  boxes: [],
  currentBox: null,
  packageRequests: [],
  loading: false,
  total: 0,
  page: 1,
  limit: 20,
}

const boxesSlice = createSlice({
  name: 'boxes',
  initialState,
  reducers: {
    setBoxes: (state, action) => {
      state.boxes = action.payload.boxes
      state.total = action.payload.count
    },
    setCurrentBox: (state, action) => {
      state.currentBox = action.payload
    },
    setPackageRequests: (state, action) => {
      state.packageRequests = action.payload.requests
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
    updateBoxInList: (state, action) => {
      const index = state.boxes.findIndex((b) => b._id === action.payload._id)
      if (index !== -1) {
        state.boxes[index] = action.payload
      }
    },
    reset: (state) => {
      state.boxes = []
      state.currentBox = null
      state.packageRequests = []
      state.page = 1
      state.limit = 20
      state.total = 0
    },
  },
})

export const {
  setBoxes,
  setCurrentBox,
  setPackageRequests,
  setLoading,
  setPage,
  setLimit,
  updateBoxInList,
  reset,
} = boxesSlice.actions

export default boxesSlice.reducer

