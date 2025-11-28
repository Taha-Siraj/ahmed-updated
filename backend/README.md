# Ababa Shipping Backend API

Complete backend API for Ababa Shipping platform built with Node.js, Express.js, and MongoDB/Mongoose.

## 🚀 Features

- **Authentication**: OTP-based authentication with JWT access tokens and refresh tokens
- **Package Management**: Track packages, request pictures/counts, manage shipping
- **Order Management**: Create and manage orders (Orderyy)
- **Wallet System**: Wallet balance, transactions, and top-up functionality
- **File Uploads**: Image uploads with local storage or S3 support
- **Admin Panel**: Admin APIs for user, package, and order management
- **Warehouse Management**: Warehouse staff can update packages and complete requests
- **Notifications**: In-app notification system
- **Rate Limiting**: Protection against abuse
- **Input Validation**: Joi-based request validation
- **Error Handling**: Centralized error handling
- **Logging**: Winston-based logging system

## 📋 Prerequisites

- Node.js 18.x or higher (LTS recommended)
- MongoDB 6.0 or higher
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   - `MONGO_URI`: MongoDB connection string
   - `JWT_SECRET`: Strong secret for JWT signing (min 32 characters)
   - Other variables as needed

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   
   # Or use Docker
   docker run -d -p 27017:27017 --name mongodb mongo:7.0
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

The server will start on `http://localhost:5000`

## 🐳 Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **View logs**
   ```bash
   docker-compose logs -f backend
   ```

3. **Stop services**
   ```bash
   docker-compose down
   ```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone number
- `POST /api/auth/verify-otp` - Verify OTP and get tokens
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/register` - Register/update user profile
- `GET /api/auth/me` - Get current user profile

### Boxes (Packages)
- `GET /api/boxes/my-boxes` - Get user's packages
- `GET /api/boxes/:id` - Get package details
- `POST /api/boxes/:id/request-picture` - Request picture for package
- `POST /api/boxes/:id/request-count` - Request count for package
- `PUT /api/boxes/:id` - Update package (warehouse/admin)

### Package Requests
- `GET /api/package-requests` - Get package requests (warehouse/admin)
- `PUT /api/package-requests/:id/complete` - Complete package request

### Orders (Orderyy)
- `POST /api/orderyy` - Create order
- `GET /api/orderyy` - Get orders
- `POST /api/orderyy/:id/quote` - Quote order (admin)
- `POST /api/orderyy/:id/confirm` - Confirm order (customer)

### Wallet
- `GET /api/wallet` - Get wallet balance
- `GET /api/wallet/transactions` - Get transactions
- `POST /api/wallet/topup` - Top up wallet

### Upload
- `POST /api/upload/image` - Upload image

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/boxes` - Get all packages
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/user/:id/balance` - Set user balance

### Health
- `GET /api/health` - Health check endpoint

## 🧪 Testing

1. **Run all tests**
   ```bash
   npm test
   ```

2. **Run tests with coverage**
   ```bash
   npm test -- --coverage
   ```

3. **Run tests in watch mode**
   ```bash
   npm run test:watch
   ```

## 📚 API Documentation

- **Postman Collection**: Import `postman_collection.json` into Postman
- **OpenAPI Spec**: See `openapi.yaml` for Swagger documentation

## 🔐 Security Features

- JWT-based authentication
- Refresh token rotation
- Rate limiting on sensitive endpoints
- Input validation with Joi
- Phone number normalization (E.164 format)
- MongoDB transactions for atomic operations
- Idempotency key support for top-up/order confirm

## 📦 Database Models

- **User**: User accounts with wallet balance
- **Package**: Shipping packages/boxes
- **PackageRequest**: Service requests (picture/count)
- **Order**: Customer orders (Orderyy)
- **Transaction**: Wallet transactions ledger
- **Upload**: File upload records
- **Notification**: In-app notifications

## 🔧 Environment Variables

See `.env.example` for all available environment variables.

Key variables:
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret (min 32 chars)
- `JWT_EXPIRE`: Access token expiry (default: 7d)
- `JWT_REFRESH_EXPIRE`: Refresh token expiry (default: 30d)
- `S3_ENABLED`: Enable S3 file storage
- `TWILIO_ENABLED`: Enable Twilio for OTP
- `MOCK_MODE`: Return OTP in response for testing

## 📱 Integration with Mobile App

The mobile app uses these endpoints:

1. **Authentication Flow**:
   - Send OTP → Verify OTP → Store tokens
   - Use access token in `Authorization: Bearer <token>` header
   - Refresh token when access token expires

2. **My Box Flow**:
   - `GET /api/boxes/my-boxes` - List packages
   - `GET /api/boxes/:id` - Package details
   - `POST /api/boxes/:id/request-picture` - Request picture
   - `POST /api/boxes/:id/request-count` - Request count

3. **Wallet Flow**:
   - `GET /api/wallet` - Check balance
   - `POST /api/wallet/topup` - Add funds
   - `GET /api/wallet/transactions` - Transaction history

4. **Order Flow**:
   - `POST /api/orderyy` - Create order (multipart/form-data)
   - `GET /api/orderyy` - List orders
   - `POST /api/orderyy/:id/confirm` - Confirm quoted order

## 🖥️ Integration with Admin Dashboard

The admin dashboard uses these endpoints:

1. **Authentication**: Same as mobile app
2. **User Management**: `GET /api/admin/users`
3. **Package Management**: `GET /api/admin/boxes`, `PUT /api/boxes/:id`
4. **Order Management**: `GET /api/admin/orders`, `POST /api/orderyy/:id/quote`
5. **Package Requests**: `GET /api/package-requests`, `PUT /api/package-requests/:id/complete`
6. **Balance Management**: `PUT /api/admin/user/:id/balance`

## 🚨 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check `MONGO_URI` format
- Verify network connectivity

### OTP Not Sending
- Check Twilio credentials if `TWILIO_ENABLED=true`
- In development, set `MOCK_MODE=true` to see OTP in response

### File Upload Issues
- Check `UPLOADS_DIR` exists and is writable
- For S3, verify credentials and bucket permissions

### JWT Errors
- Ensure `JWT_SECRET` is set and at least 32 characters
- Check token expiry settings

## 📄 License

Proprietary - All rights reserved

## 👥 Support

For issues and questions, contact the development team.
