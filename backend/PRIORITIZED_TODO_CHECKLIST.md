# Prioritized TODO Checklist - Ababa Backend

**Generated:** 2024-01-01  
**Total Estimated Hours:** 60 hours

---

## P0 - Critical Fixes (Must Fix Before Production)

### 1. Fix ORM Inconsistency ⚠️ CRITICAL
**Estimated Hours:** 8  
**Priority:** P0  
**Status:** Not Started

**Tasks:**
- [ ] Choose ORM (recommend Sequelize - already connected)
- [ ] Convert `backend/models/Box.js` from Mongoose to Sequelize
- [ ] Convert `backend/models/Orderyy.js` from Mongoose to Sequelize (if needed)
- [ ] Convert `backend/models/OrderRequest.js` from Mongoose to Sequelize (if needed)
- [ ] Remove MongoDB connection code from `backend/config/db.js` or remove file
- [ ] Update `backend/controllers/boxController.js` to use Sequelize methods
- [ ] Update `backend/controllers/orderyyController.js` to use Sequelize methods
- [ ] Remove Mongoose dependency from package.json (if not needed)
- [ ] Test all database operations

**Files Affected:**
- `backend/models/Box.js`
- `backend/models/Orderyy.js`
- `backend/models/OrderRequest.js`
- `backend/controllers/boxController.js`
- `backend/controllers/orderyyController.js`
- `backend/config/db.js`

---

### 2. Register Missing Routes
**Estimated Hours:** 2  
**Priority:** P0  
**Status:** Not Started

**Tasks:**
- [ ] Add `app.use('/api/boxes', require('./routes/boxes'));` to `backend/server.js`
- [ ] Add `app.use('/api/upload', require('./routes/upload'));` to `backend/server.js`
- [ ] Add `app.use('/api/admin', require('./routes/admin'));` to `backend/server.js`
- [ ] Test all routes are accessible
- [ ] Verify route order (specific routes before parameterized routes)

**Files Affected:**
- `backend/server.js`

---

### 3. Fix Controller ORM Method Mismatches
**Estimated Hours:** 4  
**Priority:** P0  
**Status:** Not Started

**Tasks:**
- [ ] Fix `backend/controllers/userController.js`:
  - [ ] Replace `User.findById()` with `User.findByPk()`
  - [ ] Replace `user._id` with `user.id`
  - [ ] Replace `user.balance` with `user.walletBalance`
- [ ] Fix `backend/controllers/adminController.js`:
  - [ ] Replace `User.find()` with `User.findAll()`
  - [ ] Replace Mongoose populate with Sequelize include
  - [ ] Fix field references (firstName/secondName vs firstName/lastName)
- [ ] Fix `backend/controllers/balanceController.js`:
  - [ ] Replace `User.findById()` with `User.findByPk()`
  - [ ] Replace `user.balance` with `user.walletBalance`
- [ ] Test all controller methods

**Files Affected:**
- `backend/controllers/userController.js`
- `backend/controllers/adminController.js`
- `backend/controllers/balanceController.js`

---

### 4. Implement Missing Authentication Middleware
**Estimated Hours:** 2  
**Priority:** P0  
**Status:** Not Started

**Tasks:**
- [ ] Add `protect` function to `backend/middleware/auth.js` (alias for `auth`)
- [ ] Add `customer` function to `backend/middleware/auth.js`
- [ ] Add `warehouse` function to `backend/middleware/auth.js`
- [ ] Add `admin` function to `backend/middleware/auth.js`
- [ ] Add `adminOrWarehouse` function to `backend/middleware/auth.js`
- [ ] OR: Update all routes to use existing `auth` and `adminAuth` middleware
- [ ] Test role-based access control

**Files Affected:**
- `backend/middleware/auth.js`
- `backend/routes/boxes.js`
- `backend/routes/users.js`

---

### 5. Implement Wallet Top-Up
**Estimated Hours:** 6  
**Priority:** P0  
**Status:** Not Started

**Tasks:**
- [ ] Choose payment gateway (Stripe/Tap/PayPal)
- [ ] Install payment gateway SDK
- [ ] Create payment intent/session endpoint
- [ ] Implement webhook handler for payment confirmation
- [ ] Update wallet balance on successful payment
- [ ] Create transaction record
- [ ] Add error handling
- [ ] Test payment flow

**Files Affected:**
- `backend/controllers/walletController.js`
- `backend/routes/wallet.js` (if webhook route needed)

---

## P1 - Important Features (Should Fix Soon)

### 6. Add Input Validation for All Endpoints
**Estimated Hours:** 4  
**Priority:** P1  
**Status:** Not Started

**Tasks:**
- [ ] Add Joi validation schemas for boxes endpoints
- [ ] Add Joi validation schemas for admin endpoints
- [ ] Add Joi validation schemas for upload endpoint
- [ ] Add Joi validation schemas for balance endpoints
- [ ] Ensure all POST/PUT/PATCH endpoints have validation
- [ ] Test validation errors return proper messages

**Files Affected:**
- `backend/middleware/validation.js`
- All route files

---

### 7. Implement Tests
**Estimated Hours:** 16  
**Priority:** P1  
**Status:** Not Started

**Tasks:**
- [ ] Set up test database
- [ ] Write unit tests for controllers (8 hours)
- [ ] Write integration tests for API endpoints (6 hours)
- [ ] Write tests for authentication flow (2 hours)
- [ ] Set up test coverage reporting
- [ ] Add tests to CI/CD (when implemented)

**Files Affected:**
- `backend/__tests__/` (new directory)
- `backend/jest.config.js` (new file)

---

### 8. Security Hardening
**Estimated Hours:** 4  
**Priority:** P1  
**Status:** Not Started

**Tasks:**
- [ ] Restrict CORS to specific origins
- [ ] Add rate limiting to authenticated endpoints
- [ ] Implement request size limits
- [ ] Add HTTPS enforcement middleware
- [ ] Sanitize file upload filenames
- [ ] Add input sanitization for SQL injection prevention
- [ ] Review and update JWT secret generation

**Files Affected:**
- `backend/server.js`
- `backend/middleware/upload.js`
- `backend/middleware/auth.js`

---

## P2 - Nice to Have (Can Be Done Later)

### 9. Add Background Jobs
**Estimated Hours:** 8  
**Priority:** P2  
**Status:** Not Started

**Tasks:**
- [ ] Choose queue system (Redis/BullMQ or database queue)
- [ ] Set up queue infrastructure
- [ ] Create email sending job
- [ ] Create image processing job
- [ ] Create OTP cleanup job
- [ ] Add worker process
- [ ] Test job processing

**Files Affected:**
- `backend/queue/` (new directory)
- `backend/jobs/` (new directory)
- `backend/server.js`

---

### 10. Add Monitoring & Logging
**Estimated Hours:** 6  
**Priority:** P2  
**Status:** Not Started

**Tasks:**
- [ ] Integrate Sentry for error tracking
- [ ] Add structured logging (Winston/Pino)
- [ ] Set up health check endpoint
- [ ] Add request logging middleware
- [ ] Set up log aggregation
- [ ] Add performance monitoring

**Files Affected:**
- `backend/middleware/logger.js` (new file)
- `backend/server.js`
- `backend/package.json`

---

### 11. Add Push Notifications
**Estimated Hours:** 8  
**Priority:** P2  
**Status:** Not Started

**Tasks:**
- [ ] Set up FCM (Firebase Cloud Messaging)
- [ ] Create notification service
- [ ] Send notification on service completion
- [ ] Send notification on order status change
- [ ] Store device tokens
- [ ] Test notification delivery

**Files Affected:**
- `backend/services/notification.js` (new file)
- `backend/models/DeviceToken.js` (new file)

---

### 12. Add WebSocket Support
**Estimated Hours:** 6  
**Priority:** P2  
**Status:** Not Started

**Tasks:**
- [ ] Choose WebSocket library (socket.io)
- [ ] Set up WebSocket server
- [ ] Implement real-time order updates
- [ ] Implement real-time box status updates
- [ ] Add authentication for WebSocket connections
- [ ] Test real-time functionality

**Files Affected:**
- `backend/socket/` (new directory)
- `backend/server.js`

---

### 13. Improve Migration System
**Estimated Hours:** 4  
**Priority:** P2  
**Status:** Not Started

**Tasks:**
- [ ] Set up Sequelize CLI
- [ ] Create versioned migration files
- [ ] Remove `sync({ alter: true })` from migrate.js
- [ ] Create seed files for test data
- [ ] Document migration process

**Files Affected:**
- `backend/scripts/migrate.js`
- `backend/migrations/` (new directory)

---

## Summary

### P0 Tasks (22 hours)
1. Fix ORM Inconsistency (8h)
2. Register Missing Routes (2h)
3. Fix Controller ORM Methods (4h)
4. Implement Missing Auth Middleware (2h)
5. Implement Wallet Top-Up (6h)

### P1 Tasks (24 hours)
6. Add Input Validation (4h)
7. Implement Tests (16h)
8. Security Hardening (4h)

### P2 Tasks (32 hours)
9. Add Background Jobs (8h)
10. Add Monitoring & Logging (6h)
11. Add Push Notifications (8h)
12. Add WebSocket Support (6h)
13. Improve Migration System (4h)

**Total:** 78 hours

---

## Quick Start Guide

1. **Start with P0 tasks** - These block core functionality
2. **Fix ORM first** - Everything else depends on this
3. **Register routes** - Makes endpoints accessible
4. **Fix controllers** - Ensures endpoints work correctly
5. **Add auth middleware** - Enables role-based access
6. **Implement top-up** - Completes wallet functionality

---

**Last Updated:** 2024-01-01

