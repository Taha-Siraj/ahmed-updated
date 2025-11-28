# Ababa Admin Dashboard

Production-ready admin dashboard for Ababa shipping platform built with **React 18**, **Redux Toolkit**, **Material UI**, and **Vite**.

## 🎉 Migration Complete

✅ **Successfully migrated from Vue.js to React.js**
- All Vue files removed
- Complete React implementation
- All features preserved
- Modern React patterns and best practices

See [MIGRATION_REPORT.md](./MIGRATION_REPORT.md) for full migration details.

## Features

- 🎨 Modern, premium UI with Ababa blue gradient theme
- 🔐 Role-based access control (Admin & Warehouse)
- 📊 Real-time dashboard with analytics
- 👥 User management with balance control
- 📦 Box and package request management
- 🛒 Order management and quoting
- 💰 Wallet and transaction tracking
- 🔔 Notifications system
- 📝 Audit logs
- ⚙️ Settings management
- 📱 Fully responsive design
- 🌙 Dark mode support
- ✨ Smooth page transitions (Framer Motion)
- ♿ Accessibility compliant

## Tech Stack

- **React 18.2.0** - UI library
- **React Router v6** - Routing
- **Redux Toolkit 2.0.1** - State management
- **Material UI v5** - Component library
- **ECharts** - Data visualization
- **Framer Motion** - Animations
- **React Toastify** - Toast notifications
- **Axios** - HTTP client with token refresh
- **Vite** - Build tool
- **JavaScript (ES6+)** - Language

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:5000`

## Installation

1. Clone the repository and navigate to the admin directory:
```bash
cd admin
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (if not exists):
```bash
# Create .env file
echo "VITE_API_BASE_URL=http://localhost:5000/api" > .env
```

4. Update `.env` with your configuration:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Building for Production

Build the application:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## Testing

Run unit tests:
```bash
npm test
```

Run E2E tests:
```bash
npm run test:e2e
```

## Linting

Lint code:
```bash
npm run lint
```

Format code:
```bash
npm run format
```

## Docker

Build Docker image:
```bash
docker build -t ababa-admin .
```

Run with Docker Compose:
```bash
docker-compose up -d
```

## Project Structure

```
admin/
├── public/              # Static assets
├── src/
│   ├── app/            # Redux store and slices
│   │   ├── features/   # Feature-based Redux slices
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── boxes/
│   │   │   ├── orders/
│   │   │   ├── wallet/
│   │   │   ├── notifications/
│   │   │   └── analytics/
│   │   └── store.js
│   ├── components/      # Reusable React components
│   │   └── common/      # Common components (DataTable, ChartCard, etc.)
│   ├── layout/         # Layout components
│   │   ├── AdminLayout.jsx
│   │   └── AuthLayout.jsx
│   ├── pages/          # Page components
│   │   ├── auth/       # Authentication pages
│   │   ├── dashboard/  # Dashboard pages
│   │   ├── users/      # User management
│   │   ├── boxes/      # Box management
│   │   ├── orders/     # Order management
│   │   ├── wallet/     # Wallet management
│   │   ├── notifications/ # Notifications
│   │   ├── audit/      # Audit logs
│   │   └── settings/   # Settings
│   ├── services/       # API client
│   │   └── apiClient.js
│   ├── utils/          # Utility functions
│   │   ├── constants.js
│   │   ├── formatters.js
│   │   └── validators.js
│   ├── styles/         # Global styles and themes
│   │   ├── theme.js    # MUI theme
│   │   ├── variables.scss
│   │   └── main.scss
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vite.config.ts
├── package.json
├── MIGRATION_REPORT.md
├── CLEAN_TREE.md
└── README.md
```

See [CLEAN_TREE.md](./CLEAN_TREE.md) for detailed project structure.

## API Integration

The admin dashboard integrates with the Ababa backend API. Key endpoints:

### Authentication
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Verify OTP and login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh access token

### Users (Admin)
- `GET /api/admin/users` - List all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/admin/user/:id/balance` - Update user balance

### Boxes
- `GET /api/admin/boxes` - List all boxes
- `GET /api/boxes/:id` - Get box by ID
- `PUT /api/boxes/:id` - Update box
- `GET /api/package-requests` - List package requests
- `PUT /api/package-requests/:id/complete` - Complete request

### Orders
- `GET /api/admin/orders` - List all orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Quote order
- `POST /api/orders/:id/confirm` - Confirm order

### Wallet
- `GET /api/wallet/me` - Get wallet balance
- `GET /api/wallet/transactions` - Get transactions
- `POST /api/wallet/credit` - Credit wallet
- `POST /api/wallet/debit` - Debit wallet

### Upload
- `POST /api/upload/image` - Upload image (multipart/form-data)

## Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: `http://localhost:5000/api`)

## Role-Based Access Control

- **Admin**: Full access to all features
- **Warehouse**: Access to boxes, orders, and package requests
- **Customer**: Limited access (not applicable in admin dashboard)

Routes and UI elements are automatically hidden/disabled based on user role using `ProtectedRoute` component.

## State Management

The app uses **Redux Toolkit** for state management:

- **Auth Slice**: Authentication state, user info, tokens
- **Users Slice**: User list and details
- **Boxes Slice**: Box management
- **Orders Slice**: Order management
- **Wallet Slice**: Wallet operations
- **Notifications Slice**: Notification system
- **Analytics Slice**: Dashboard statistics

## API Client Features

The `apiClient.js` includes:
- ✅ Automatic token injection in requests
- ✅ Token refresh on 401 errors
- ✅ Request queue management
- ✅ Automatic retry after token refresh
- ✅ Error handling and logging

## Deployment

### Production Build

1. Build the application:
```bash
npm run build
```

2. The `dist/` folder contains the production-ready static files.

### Docker Deployment

1. Build the Docker image:
```bash
docker build -t ababa-admin .
```

2. Run the container:
```bash
docker run -d -p 3000:80 ababa-admin
```

### Nginx Deployment

1. Copy the `dist/` folder to your server
2. Configure Nginx (see `nginx.conf` for reference)
3. Update API proxy settings if needed

## Migration Notes

This project was migrated from Vue.js to React.js. Key changes:

- Vue 3 → React 18
- Pinia → Redux Toolkit
- Vue Router → React Router v6
- Vuetify → Material UI
- TypeScript → JavaScript

All features have been preserved and the codebase follows React best practices.

## Contributing

1. Follow the code style (ESLint + Prettier)
2. Write tests for new features
3. Update documentation as needed
4. Use functional components with hooks
5. Follow Redux Toolkit patterns

## License

Proprietary - Ababa Shipping Platform

## Support

For issues and questions, contact the development team.

---

**Last Updated:** After React migration
**Version:** 2.0.0 (React)
