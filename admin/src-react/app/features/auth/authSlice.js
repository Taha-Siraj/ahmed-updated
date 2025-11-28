import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authApi } from './authApi'
import apiClient from '../../../services/apiClient'

const initialState = {
  user: null,
  token: localStorage.getItem('auth_token') || null,
  refreshToken: localStorage.getItem('refresh_token') || null,
  isAuthenticated: false,
  loading: false,
  error: null,
}

// Async thunks
export const sendOTP = createAsyncThunk(
  'auth/sendOTP',
  async (phone, { rejectWithValue }) => {
    try {
      const response = await authApi.sendOTP(phone)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send OTP')
    }
  }
)

export const verifyOTP = createAsyncThunk(
  'auth/verifyOTP',
  async ({ phone, otpCode, firstName, secondName }, { rejectWithValue }) => {
    try {
      const response = await authApi.verifyOTP({ phone, otpCode, firstName, secondName })
      const { token, user } = response.data
      
      localStorage.setItem('auth_token', token)
      if (response.data.refreshToken) {
        localStorage.setItem('refresh_token', response.data.refreshToken)
      }
      
      return { token, user }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed')
    }
  }
)

export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.getMe()
      return response.data.user
    } catch (error) {
      // Clear invalid tokens
      localStorage.removeItem('auth_token')
      localStorage.removeItem('refresh_token')
      return rejectWithValue(error.response?.data?.message || 'Not authenticated')
    }
  }
)

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('refresh_token')
  return null
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload
      localStorage.setItem('auth_token', action.payload)
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Send OTP
      .addCase(sendOTP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(sendOTP.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(sendOTP.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Verify OTP
      .addCase(verifyOTP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
      })
      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.loading = true
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.refreshToken = null
        state.isAuthenticated = false
      })
  },
})

export const { setToken, clearError } = authSlice.actions

// Selectors
export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin'
export const selectIsWarehouse = (state) => 
  state.auth.user?.role === 'warehouse' || state.auth.user?.role === 'admin'

export default authSlice.reducer

