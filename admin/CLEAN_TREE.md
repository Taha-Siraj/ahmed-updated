# Ababa Admin Dashboard - Project Structure

## Final Clean Project Tree

```
admin/
├── public/
│   └── vite.svg
├── src/
│   ├── app/
│   │   ├── features/
│   │   │   ├── analytics/
│   │   │   │   └── analyticsSlice.js
│   │   │   ├── auth/
│   │   │   │   ├── authApi.js
│   │   │   │   └── authSlice.js
│   │   │   ├── boxes/
│   │   │   │   └── boxesSlice.js
│   │   │   ├── notifications/
│   │   │   │   └── notificationsSlice.js
│   │   │   ├── orders/
│   │   │   │   └── ordersSlice.js
│   │   │   ├── users/
│   │   │   │   └── usersSlice.js
│   │   │   └── wallet/
│   │   │       └── walletSlice.js
│   │   └── store.js
│   ├── components/
│   │   └── common/
│   │       ├── ChartCard.jsx
│   │       ├── ConfirmDialog.jsx
│   │       ├── DataTable.jsx
│   │       ├── FileUploader.jsx
│   │       ├── ProtectedRoute.jsx
│   │       └── StatusBadge.jsx
│   ├── layout/
│   │   ├── AdminLayout.jsx
│   │   └── AuthLayout.jsx
│   ├── pages/
│   │   ├── audit/
│   │   │   └── AuditLogs.jsx
│   │   ├── auth/
│   │   │   └── Login.jsx
│   │   ├── boxes/
│   │   │   ├── BoxDetail.jsx
│   │   │   ├── BoxesList.jsx
│   │   │   └── Requests.jsx
│   │   ├── dashboard/
│   │   │   ├── Analytics.jsx
│   │   │   └── Overview.jsx
│   │   ├── notifications/
│   │   │   └── Notifications.jsx
│   │   ├── orders/
│   │   │   ├── OrderDetail.jsx
│   │   │   └── OrdersList.jsx
│   │   ├── settings/
│   │   │   ├── General.jsx
│   │   │   └── Security.jsx
│   │   ├── users/
│   │   │   ├── UserDetail.jsx
│   │   │   └── UsersList.jsx
│   │   └── wallet/
│   │       ├── Transactions.jsx
│   │       └── WalletOverview.jsx
│   ├── services/
│   │   └── apiClient.js
│   ├── styles/
│   │   ├── main.scss
│   │   ├── theme.js
│   │   └── variables.scss
│   ├── utils/
│   │   ├── constants.js
│   │   ├── formatters.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.ts
├── MIGRATION_REPORT.md
├── CLEAN_TREE.md
└── README.md
```

## Directory Structure Explanation

### `/src/app/`
Redux store and feature slices organized by domain.

### `/src/app/features/`
Feature-based Redux slices:
- **analytics/** - Dashboard statistics
- **auth/** - Authentication state and API
- **boxes/** - Box management
- **notifications/** - Notification system
- **orders/** - Order management
- **users/** - User management
- **wallet/** - Wallet operations

### `/src/components/`
Reusable React components:
- **common/** - Shared components (DataTable, ChartCard, etc.)

### `/src/layout/`
Layout components:
- **AdminLayout.jsx** - Main admin dashboard layout
- **AuthLayout.jsx** - Authentication pages layout

### `/src/pages/`
Page components organized by feature:
- **auth/** - Login page
- **dashboard/** - Dashboard overview and analytics
- **users/** - User list and detail pages
- **boxes/** - Box management pages
- **orders/** - Order management pages
- **wallet/** - Wallet and transaction pages
- **notifications/** - Notifications page
- **audit/** - Audit logs page
- **settings/** - Settings pages

### `/src/services/`
API client and service utilities:
- **apiClient.js** - Axios instance with interceptors

### `/src/styles/`
Styling files:
- **theme.js** - MUI theme configuration
- **variables.scss** - SCSS variables
- **main.scss** - Global styles

### `/src/utils/`
Utility functions:
- **constants.js** - Application constants
- **formatters.js** - Data formatting utilities
- **validators.js** - Form validation functions

## File Naming Conventions

- **Components:** PascalCase (e.g., `DataTable.jsx`)
- **Pages:** PascalCase (e.g., `Login.jsx`)
- **Slices:** camelCase (e.g., `authSlice.js`)
- **Utils:** camelCase (e.g., `formatters.js`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `BOX_STATUSES`)

## Technology Stack

- **React 18.2.0** - UI library
- **React Router v6** - Routing
- **Redux Toolkit** - State management
- **Material UI v5** - Component library
- **ECharts** - Charts and graphs
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **Vite** - Build tool

## No Vue Files Remaining

✅ All Vue files have been removed
✅ All TypeScript files converted to JavaScript
✅ Clean React-only codebase

