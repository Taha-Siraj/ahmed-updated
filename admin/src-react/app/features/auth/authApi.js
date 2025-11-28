import { createApi } from '@reduxjs/toolkit/query/react'
import apiClient from '../../../services/apiClient'

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: async (args) => {
    try {
      let response
      if (args.method === 'POST' || args.method === 'PUT') {
        response = await apiClient.post(args.url, args.body)
      } else {
        response = await apiClient.get(args.url, { params: args.params })
      }
      return { data: response.data }
    } catch (error) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data,
        },
      }
    }
  },
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    sendOTP: builder.mutation({
      query: (phone) => ({
        url: '/auth/send-otp',
        method: 'POST',
        body: { phone },
      }),
    }),
    verifyOTP: builder.mutation({
      query: ({ phone, otpCode, firstName, secondName }) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: { phone, otpCode, firstName, secondName },
      }),
    }),
    getMe: builder.query({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
    refreshToken: builder.mutation({
      query: (refreshToken) => ({
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken },
      }),
    }),
  }),
})

export const {
  useSendOTPMutation,
  useVerifyOTPMutation,
  useGetMeQuery,
  useRefreshTokenMutation,
} = authApi

// Direct API functions for use outside components
export const sendOTP = async (phone) => {
  return apiClient.post('/auth/send-otp', { phone })
}

export const verifyOTP = async (data) => {
  return apiClient.post('/auth/verify-otp', data)
}

export const getMe = async () => {
  return apiClient.get('/auth/me')
}

export const refreshToken = async (refreshToken) => {
  return apiClient.post('/auth/refresh', { refreshToken })
}

