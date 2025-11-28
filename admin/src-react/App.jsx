import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { checkAuth } from './app/features/auth/authSlice'
import ProtectedRoute from './components/common/ProtectedRoute'
import AuthLayout from './layout/AuthLayout'
import AdminLayout from './layout/AdminLayout'

// Auth
import Login from './pages/auth/Login'

// Dashboard
import Overview from './pages/dashboard/Overview'
import Analytics from './pages/dashboard/Analytics'

// Users
import UsersList from './pages/users/UsersList'
import UserDetail from './pages/users/UserDetail'

// Boxes
import BoxesList from './pages/boxes/BoxesList'
import BoxDetail from './pages/boxes/BoxDetail'
import Requests from './pages/boxes/Requests'

// Orders
import OrdersList from './pages/orders/OrdersList'
import OrderDetail from './pages/orders/OrderDetail'

// Wallet
import WalletOverview from './pages/wallet/WalletOverview'
import Transactions from './pages/wallet/Transactions'

// Notifications
import Notifications from './pages/notifications/Notifications'

// Audit
import AuditLogs from './pages/audit/AuditLogs'

// Settings
import General from './pages/settings/General'
import Security from './pages/settings/Security'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
}

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <AuthLayout>
                <motion.div {...pageTransition}>
                  <Login />
                </motion.div>
              </AuthLayout>
            )
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <motion.div {...pageTransition}>
                <Overview />
              </motion.div>
            }
          />
          <Route
            path="analytics"
            element={
              <motion.div {...pageTransition}>
                <Analytics />
              </motion.div>
            }
          />
          <Route
            path="users"
            element={
              <ProtectedRoute requireAdmin>
                <motion.div {...pageTransition}>
                  <UsersList />
                </motion.div>
              </ProtectedRoute>
            }
          />
          <Route
            path="users/:id"
            element={
              <ProtectedRoute requireAdmin>
                <motion.div {...pageTransition}>
                  <UserDetail />
                </motion.div>
              </ProtectedRoute>
            }
          />
          <Route
            path="boxes"
            element={
              <motion.div {...pageTransition}>
                <BoxesList />
              </motion.div>
            }
          />
          <Route
            path="boxes/:id"
            element={
              <motion.div {...pageTransition}>
                <BoxDetail />
              </motion.div>
            }
          />
          <Route
            path="boxes/requests"
            element={
              <motion.div {...pageTransition}>
                <Requests />
              </motion.div>
            }
          />
          <Route
            path="orders"
            element={
              <motion.div {...pageTransition}>
                <OrdersList />
              </motion.div>
            }
          />
          <Route
            path="orders/:id"
            element={
              <motion.div {...pageTransition}>
                <OrderDetail />
              </motion.div>
            }
          />
          <Route
            path="wallet"
            element={
              <motion.div {...pageTransition}>
                <WalletOverview />
              </motion.div>
            }
          />
          <Route
            path="wallet/transactions"
            element={
              <motion.div {...pageTransition}>
                <Transactions />
              </motion.div>
            }
          />
          <Route
            path="notifications"
            element={
              <motion.div {...pageTransition}>
                <Notifications />
              </motion.div>
            }
          />
          <Route
            path="audit"
            element={
              <ProtectedRoute requireAdmin>
                <motion.div {...pageTransition}>
                  <AuditLogs />
                </motion.div>
              </ProtectedRoute>
            }
          />
          <Route
            path="settings"
            element={
              <ProtectedRoute requireAdmin>
                <motion.div {...pageTransition}>
                  <General />
                </motion.div>
              </ProtectedRoute>
            }
          />
          <Route
            path="settings/security"
            element={
              <ProtectedRoute requireAdmin>
                <motion.div {...pageTransition}>
                  <Security />
                </motion.div>
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App

