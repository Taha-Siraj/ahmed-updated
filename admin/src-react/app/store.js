import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import usersReducer from './features/users/usersSlice'
import boxesReducer from './features/boxes/boxesSlice'
import ordersReducer from './features/orders/ordersSlice'
import walletReducer from './features/wallet/walletSlice'
import notificationsReducer from './features/notifications/notificationsSlice'
import analyticsReducer from './features/analytics/analyticsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    boxes: boxesReducer,
    orders: ordersReducer,
    wallet: walletReducer,
    notifications: notificationsReducer,
    analytics: analyticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export default store

