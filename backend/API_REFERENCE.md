# Ababa Shipping API Reference

Base URL: `http://localhost:5000/api`

All responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": { ... }
}
```

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

**Note:** Authentication is OTP-based. No passwords are used.

---

## AUTH MODULE

### Send OTP
**POST** `/auth/send-otp`

**Access:** Public

**Request Body:**
```json
{
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "otpCode": "123456"
  }
}
```
*Note: OTP code is only returned in development mode. In production, it should be sent via SMS.*

### Verify OTP and Register/Login
**POST** `/auth/verify-otp`

**Access:** Public

**Request Body (for new user):**
```json
{
  "phone": "+1234567890",
  "otpCode": "123456",
  "firstName": "Ahmed",
  "secondName": "Mohammed"
}
```

**Request Body (for existing user):**
```json
{
  "phone": "+1234567890",
  "otpCode": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP verified successfully",
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "firstName": "Ahmed",
      "secondName": "Mohammed",
      "phone": "+1234567890",
      "accountNumber": "am1234",
      "role": "customer",
      "balance": 0
    }
  }
}
```

### Get Current User
**GET** `/auth/me`

**Access:** Private (All authenticated users)

**Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": {
      "id": "user_id",
      "firstName": "Ahmed",
      "secondName": "Mohammed",
      "phone": "+1234567890",
      "accountNumber": "am1234",
      "role": "customer",
      "balance": 0
    }
  }
}
```

---

## USER MODULE

### Get My Profile
**GET** `/users/me`

**Access:** Private (All authenticated users)

**Response:**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "user": {
      "id": "user_id",
      "firstName": "Ahmed",
      "secondName": "Mohammed",
      "phone": "+1234567890",
      "accountNumber": "am1234",
      "role": "customer",
      "balance": 100.50
    }
  }
}
```

### Get User by ID
**GET** `/users/:id`

**Access:** Private
- Customer can only see their own profile
- Admin/Warehouse can see all users

**Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": {
      "id": "user_id",
      "firstName": "Ahmed",
      "secondName": "Mohammed",
      "phone": "+1234567890",
      "accountNumber": "am1234",
      "role": "customer",
      "balance": 100.50
    }
  }
}
```

### Update User Balance (Admin)
**PATCH** `/users/update-balance`

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "userId": "user_id",
  "amount": 150.00
}
```

**Response:**
```json
{
  "success": true,
  "message": "Balance updated successfully",
  "data": {
    "user": {
      "id": "user_id",
      "accountNumber": "am1234",
      "balance": 150.00
    }
  }
}
```

---

## WALLET MODULE

### Deposit Money
**POST** `/wallet/deposit`

**Access:** Private (All authenticated users)

**Request Body:**
```json
{
  "amount": 50.00
}
```

**Response:**
```json
{
  "success": true,
  "message": "Deposit successful",
  "data": {
    "balance": 150.00,
    "depositedAmount": 50.00
  }
}
```

### Charge Service (Admin)
**POST** `/wallet/charge-service`

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "customerId": "customer_id",
  "amount": 10.00,
  "serviceType": "picture_service"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Service charged successfully",
  "data": {
    "customerBalance": 140.00,
    "chargedAmount": 10.00,
    "serviceType": "picture_service"
  }
}
```

### Get Wallet Balance
**GET** `/wallet/me`

**Access:** Private (All authenticated users)

**Response:**
```json
{
  "success": true,
  "message": "Wallet retrieved successfully",
  "data": {
    "balance": 150.00,
    "accountNumber": "am1234",
    "user": {
      "id": "user_id",
      "firstName": "Ahmed",
      "secondName": "Mohammed",
      "phone": "+1234567890"
    }
  }
}
```

### Get Transaction History
**GET** `/wallet/transactions`

**Access:** Private (All authenticated users)

**Query Parameters:**
- `limit` (optional): Number of transactions to return (default: 50)
- `skip` (optional): Number of transactions to skip (default: 0)

**Example:** `/wallet/transactions?limit=20&skip=0`

**Response:**
```json
{
  "success": true,
  "message": "Transactions retrieved successfully",
  "data": {
    "transactions": [
      {
        "_id": "transaction_id",
        "userId": "user_id",
        "type": "deposit",
        "amount": 50.00,
        "balanceBefore": 100.00,
        "balanceAfter": 150.00,
        "description": "Deposit of $50",
        "relatedId": null,
        "relatedType": null,
        "createdAt": "2024-01-01T00:00:00.000Z"
      },
      {
        "_id": "transaction_id",
        "userId": "user_id",
        "type": "service_charge",
        "amount": 1.00,
        "balanceBefore": 150.00,
        "balanceAfter": 149.00,
        "description": "Picture service request for box TRACK123456",
        "relatedId": "box_id",
        "relatedType": "box",
        "createdAt": "2024-01-01T01:00:00.000Z"
      }
    ],
    "count": 2,
    "total": 2
  }
}
```

**Transaction Types:**
- `deposit`: Money deposited to wallet
- `withdrawal`: Money withdrawn from wallet
- `service_charge`: Payment for box services (picture/count)
- `order_payment`: Payment for approved order
- `refund`: Refunded amount

---

## BOX MODULE

### Create Box (Warehouse)
**POST** `/boxes`

**Access:** Private (Warehouse only)

**Request Body:**
```json
{
  "customerId": "customer_id",
  "trackingNumber": "TRACK123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Box created successfully",
  "data": {
    "box": {
      "_id": "box_id",
      "customerId": "customer_id",
      "trackingNumber": "TRACK123456",
      "status": "arrived",
      "pictureRequestCost": 1,
      "countRequestCost": 1,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Get My Boxes (Customer)
**GET** `/boxes/my-boxes`

**Access:** Private (Customer only)

**Response:**
```json
{
  "success": true,
  "message": "Boxes retrieved successfully",
  "data": {
    "boxes": [
      {
        "_id": "box_id",
        "customerId": {
          "_id": "customer_id",
          "firstName": "Ahmed",
          "secondName": "Mohammed",
          "phone": "+1234567890",
          "accountNumber": "am1234"
        },
        "trackingNumber": "TRACK123456",
        "status": "completed",
        "pictureRequest": true,
        "pictureRequestPaid": true,
        "countRequest": true,
        "countRequestPaid": true,
        "totalItemsCount": 5
      }
    ],
    "count": 1
  }
}
```

### Get Single Box
**GET** `/boxes/:id`

**Access:** Private
- Customer can only see their own boxes
- Admin/Warehouse can see all boxes

**Response:**
```json
{
  "success": true,
  "message": "Box retrieved successfully",
  "data": {
    "box": {
      "_id": "box_id",
      "customerId": {
        "_id": "customer_id",
        "firstName": "Ahmed",
        "secondName": "Mohammed",
        "phone": "+1234567890",
        "accountNumber": "am1234"
      },
      "trackingNumber": "TRACK123456",
      "outsideImageURL": "http://localhost:5000/uploads/image-123.jpg",
      "insideImageURL": "http://localhost:5000/uploads/inside-123.jpg",
      "dimensions": {
        "w": 10,
        "h": 8,
        "l": 6
      },
      "weight": 2.5,
      "shippingCost": 25.00,
      "status": "completed",
      "pictureRequest": true,
      "countRequest": true,
      "pictureRequestCost": 1,
      "countRequestCost": 1,
      "pictureRequestPaid": true,
      "countRequestPaid": true,
      "totalItemsCount": 5,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Update Box (Warehouse/Admin)
**PUT** `/boxes/:id`

**Access:** Private (Warehouse/Admin)

**Request Body (all fields optional):**
```json
{
  "outsideImageURL": "http://localhost:5000/uploads/image-123.jpg",
  "insideImageURL": "http://localhost:5000/uploads/inside-123.jpg",
  "dimensions": {
    "w": 10,
    "h": 8,
    "l": 6
  },
  "weight": 2.5,
  "shippingCost": 25.00,
  "status": "measured",
  "totalItemsCount": 5
}
```

**Status Flow:**
- `arrived` → `measured` (when weight + dimensions added)
- `measured` → `cost-added` (when shippingCost added)
- `cost-added` → `completed` (manual update)

**Response:**
```json
{
  "success": true,
  "message": "Box updated successfully",
  "data": {
    "box": { ... }
  }
}
```

### Request Picture Service (Customer)
**POST** `/boxes/:id/request-picture`

**Access:** Private (Customer only)

**Description:** Requests inside picture service and automatically deducts cost ($1) from customer's wallet. Creates a transaction record.

**Response:**
```json
{
  "success": true,
  "message": "Picture service requested and paid successfully",
  "data": {
    "box": { ... },
    "chargedAmount": 1,
    "remainingBalance": 149.00
  }
}
```

**Error Response (Insufficient Balance):**
```json
{
  "success": false,
  "message": "Insufficient balance",
  "data": {
    "currentBalance": 0.50,
    "requiredAmount": 1
  }
}
```

### Request Count Service (Customer)
**POST** `/boxes/:id/request-count`

**Access:** Private (Customer only)

**Description:** Requests item count service and automatically deducts cost ($1) from customer's wallet. Creates a transaction record.

**Response:**
```json
{
  "success": true,
  "message": "Count service requested and paid successfully",
  "data": {
    "box": { ... },
    "chargedAmount": 1,
    "remainingBalance": 148.00
  }
}
```

### Get All Boxes (Admin/Warehouse)
**GET** `/boxes`

**Access:** Private (Admin/Warehouse)

**Query Parameters:**
- `status` (optional): Filter by status (arrived, measured, cost-added, completed)
- `customerId` (optional): Filter by customer ID

**Example:** `/boxes?status=arrived&customerId=123`

**Response:**
```json
{
  "success": true,
  "message": "Boxes retrieved successfully",
  "data": {
    "boxes": [...],
    "count": 10
  }
}
```

### Delete Box (Admin)
**DELETE** `/boxes/:id`

**Access:** Private (Admin only)

**Response:**
```json
{
  "success": true,
  "message": "Box deleted successfully",
  "data": {}
}
```

---

## ORDER MODULE

### Create Order Request (Customer)
**POST** `/orders`

**Access:** Private (Customer only)

**Request Body:**
```json
{
  "productImageURL": "http://localhost:5000/uploads/product-123.jpg",
  "productLink": "https://example.com/product/123",
  "quantity": 2,
  "notes": "Please handle with care"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order request created successfully",
  "data": {
    "order": {
      "_id": "order_id",
      "customerId": {
        "_id": "customer_id",
        "firstName": "Ahmed",
        "secondName": "Mohammed",
        "phone": "+1234567890",
        "accountNumber": "am1234"
      },
      "productImageURL": "http://localhost:5000/uploads/product-123.jpg",
      "productLink": "https://example.com/product/123",
      "quantity": 2,
      "notes": "Please handle with care",
      "status": "pending",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Get My Orders (Customer)
**GET** `/orders/my-orders`

**Access:** Private (Customer only)

**Response:**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [...],
    "count": 3
  }
}
```

### Get Single Order
**GET** `/orders/:id`

**Access:** Private
- Customer can only see their own orders
- Admin can see all orders

**Response:**
```json
{
  "success": true,
  "message": "Order retrieved successfully",
  "data": {
    "order": {
      "_id": "order_id",
      "customerId": {
        "_id": "customer_id",
        "firstName": "Ahmed",
        "secondName": "Mohammed",
        "phone": "+1234567890",
        "accountNumber": "am1234"
      },
      "productImageURL": "http://localhost:5000/uploads/product-123.jpg",
      "productLink": "https://example.com/product/123",
      "quantity": 2,
      "notes": "Please handle with care",
      "productCost": 50.00,
      "shippingCost": 15.00,
      "serviceFee": 5.00,
      "finalTotal": 70.00,
      "status": "quoted",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Update Quotation (Admin)
**PUT** `/orders/:id`

**Access:** Private (Admin only)

**Request Body (all fields optional):**
```json
{
  "productCost": 50.00,
  "shippingCost": 15.00,
  "serviceFee": 5.00,
  "finalTotal": 70.00,
  "status": "quoted"
}
```

**Quotation Status Flow:**
- `pending` → `quoted` (auto-updated when all costs are provided)
- `quoted` → `approved` (customer approves - balance auto-deducted)
- `quoted` → `rejected` (customer cancels)

**Response:**
```json
{
  "success": true,
  "message": "Quotation updated successfully",
  "data": {
    "order": { ... }
  }
}
```

### Approve/Cancel Order (Customer)
**POST** `/orders/:id/approve`

**Access:** Private (Customer only)

**Request Body:**
```json
{
  "action": "approve"
}
```
or
```json
{
  "action": "cancel"
}
```

**Response (Approve - Balance Auto-Deducted):**
```json
{
  "success": true,
  "message": "Order approved and payment processed successfully",
  "data": {
    "order": { ... },
    "chargedAmount": 70.00,
    "remainingBalance": 80.00
  }
}
```

**Response (Cancel):**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": {
    "order": { ... }
  }
}
```

**Error Response (Insufficient Balance):**
```json
{
  "success": false,
  "message": "Insufficient balance",
  "data": {
    "currentBalance": 50.00,
    "requiredAmount": 70.00
  }
}
```

### Get All Orders (Admin)
**GET** `/orders`

**Access:** Private (Admin only)

**Query Parameters:**
- `status` (optional): Filter by status (pending, quoted, approved, rejected)
- `customerId` (optional): Filter by customer ID

**Example:** `/orders?status=pending`

**Response:**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [...],
    "count": 8
  }
}
```

### Delete Order (Admin)
**DELETE** `/orders/:id`

**Access:** Private (Admin only)

**Response:**
```json
{
  "success": true,
  "message": "Order deleted successfully",
  "data": {}
}
```

---

## ADMIN MODULE

### List All Users
**GET** `/admin/users`

**Access:** Private (Admin only)

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": {
    "users": [
      {
        "_id": "user_id",
        "firstName": "Ahmed",
        "secondName": "Mohammed",
        "phone": "+1234567890",
        "accountNumber": "am1234",
        "role": "customer",
        "balance": 100.50,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "count": 1
  }
}
```

### List All Boxes
**GET** `/admin/boxes`

**Access:** Private (Admin only)

**Response:**
```json
{
  "success": true,
  "message": "Boxes retrieved successfully",
  "data": {
    "boxes": [...],
    "count": 10
  }
}
```

### List All Orders
**GET** `/admin/orders`

**Access:** Private (Admin only)

**Response:**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [...],
    "count": 8
  }
}
```

### Update User Balance (Admin)
**PUT** `/admin/user/:id/balance`

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "amount": 150.00,
  "operation": "set"
}
```

**Operations:**
- `add`: Add amount to current balance
- `deduct`: Deduct amount from current balance
- `set`: Set balance to exact amount

**Response:**
```json
{
  "success": true,
  "message": "Balance updated successfully",
  "data": {
    "user": {
      "id": "user_id",
      "accountNumber": "am1234",
      "balance": 150.00
    }
  }
}
```

---

## UPLOAD MODULE

### Upload Image
**POST** `/upload/image`

**Access:** Private (All authenticated users)

**Request:** 
- Method: `POST`
- Content-Type: `multipart/form-data`
- Field name: `image`
- File: Image file (max 5MB)

**Response:**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "imageURL": "http://localhost:5000/uploads/image-1234567890-123456789.jpg",
    "filename": "image-1234567890-123456789.jpg"
  }
}
```

---

## ERROR RESPONSES

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Phone number is required",
    "OTP code is required"
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please provide a token."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Box not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## USER ROLES

- **customer**: Default role for registered users
- **admin**: Full access to all modules, can charge services, update quotations, manage users
- **warehouse**: Can manage boxes (create, update, upload images, add item count)

---

## STATUS VALUES

### Box Status
- `arrived`: Box has arrived at warehouse
- `measured`: Dimensions and weight have been added
- `cost-added`: Shipping cost has been added
- `completed`: Box processing is complete

### Order Status
- `pending`: Order request submitted, awaiting admin review
- `quoted`: Admin has provided quotation
- `approved`: Customer has approved the quotation (balance deducted)
- `rejected`: Customer has cancelled the order

---

## ACCOUNT NUMBER FORMAT

Account numbers are automatically generated when a user registers:
- Format: `<firstLetterOfFirstName><firstLetterOfSecondName><4-digit-random-number>`
- Example: `firstName = "Ahmed"`, `secondName = "Mohammed"` → `accountNumber = "am1234"`
- All letters are lowercase

---

## PAID SERVICES

### Picture Service
- Default cost: **1 USD**
- Customer requests via: `POST /api/boxes/:id/request-picture`
- Payment is automatically deducted from customer's wallet
- Transaction record is created
- Warehouse/Admin can then upload `insideImageURL`

### Count Service
- Default cost: **1 USD**
- Customer requests via: `POST /api/boxes/:id/request-count`
- Payment is automatically deducted from customer's wallet
- Transaction record is created
- Warehouse/Admin can then update `totalItemsCount`

---

## TRANSACTION HISTORY

All wallet operations create transaction records:
- **Deposits**: `type: "deposit"`
- **Service Charges**: `type: "service_charge"` (for picture/count requests)
- **Order Payments**: `type: "order_payment"` (when order is approved)
- **Withdrawals**: `type: "withdrawal"` (if implemented)
- **Refunds**: `type: "refund"` (if implemented)

Each transaction includes:
- `balanceBefore`: Balance before transaction
- `balanceAfter`: Balance after transaction
- `description`: Human-readable description
- `relatedId`: ID of related entity (box, order, etc.)
- `relatedType`: Type of related entity ("box", "order", "service", or null)

---

## NOTES

1. All timestamps are in ISO 8601 format
2. Image URLs are returned as full URLs (http://localhost:5000/uploads/filename)
3. JWT tokens expire in 7 days (configurable via JWT_EXPIRE)
4. OTP codes expire in 10 minutes
5. All monetary values are in numbers (not strings)
6. Dimensions use: `w` (width), `h` (height), `l` (length)
7. Weight is in the same unit (specify in your frontend)
8. Service costs default to 1 USD but can be configured per box
9. When customer approves an order, the `finalTotal` is automatically deducted from their balance
10. Account numbers are unique and auto-generated
11. All wallet operations create transaction history records
12. Transaction history can be retrieved via `GET /api/wallet/transactions`

---

## AUTHENTICATION FLOW

1. **Send OTP**: `POST /api/auth/send-otp` with phone number
2. **Receive OTP**: OTP is sent via SMS (or logged in development)
3. **Verify OTP**: `POST /api/auth/verify-otp` with phone, OTP, and names (if new user)
4. **Get Token**: JWT token is returned for authenticated requests
5. **Use Token**: Include `Authorization: Bearer <token>` in all protected routes

---

## WALLET FLOW

1. **Deposit**: Customer deposits money via `POST /api/wallet/deposit` (creates transaction)
2. **Request Service**: Customer requests paid service (picture/count) - balance auto-deducted (creates transaction)
3. **Approve Order**: Customer approves quoted order - `finalTotal` auto-deducted (creates transaction)
4. **Check Balance**: Customer checks balance via `GET /api/wallet/me`
5. **View History**: Customer views transaction history via `GET /api/wallet/transactions`

---

## COMPLETE WORKFLOW EXAMPLES

### Customer Registration & First Box Service Request
1. `POST /api/auth/send-otp` → Get OTP
2. `POST /api/auth/verify-otp` → Register and get token
3. `POST /api/wallet/deposit` → Add money to wallet (creates transaction)
4. Warehouse: `POST /api/boxes` → Create box for customer
5. `POST /api/boxes/:id/request-picture` → Request picture (balance deducted, transaction created)
6. Warehouse: `PUT /api/boxes/:id` → Upload inside image
7. `GET /api/wallet/transactions` → View transaction history

### Order Request & Approval Flow
1. `POST /api/orders` → Customer creates order request
2. Admin: `PUT /api/orders/:id` → Add quotation (productCost, shippingCost, serviceFee, finalTotal)
3. `POST /api/orders/:id/approve` → Customer approves (balance auto-deducted, transaction created)
4. `GET /api/wallet/transactions` → View transaction history

### Admin Balance Management
1. Admin: `GET /api/admin/users` → List all users
2. Admin: `PUT /api/admin/user/:id/balance` → Update user balance (add/deduct/set)
3. Admin: `GET /api/admin/boxes` → View all boxes
4. Admin: `GET /api/admin/orders` → View all orders

---

## ENDPOINT SUMMARY

### Public Endpoints
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Verify OTP and login/register

### Customer Endpoints
- `GET /api/auth/me` - Get current user
- `GET /api/users/me` - Get my profile
- `GET /api/users/:id` - Get user by ID (own profile only)
- `POST /api/wallet/deposit` - Deposit money
- `GET /api/wallet/me` - Get wallet balance
- `GET /api/wallet/transactions` - Get transaction history
- `GET /api/boxes/my-boxes` - Get my boxes
- `GET /api/boxes/:id` - Get single box (own boxes only)
- `POST /api/boxes/:id/request-picture` - Request picture service
- `POST /api/boxes/:id/request-count` - Request count service
- `POST /api/orders` - Create order request
- `GET /api/orders/my-orders` - Get my orders
- `GET /api/orders/:id` - Get single order (own orders only)
- `POST /api/orders/:id/approve` - Approve/cancel order
- `POST /api/upload/image` - Upload image

### Warehouse Endpoints
- All customer endpoints, plus:
- `POST /api/boxes` - Create box
- `PUT /api/boxes/:id` - Update box
- `GET /api/boxes` - Get all boxes

### Admin Endpoints
- All warehouse endpoints, plus:
- `GET /api/admin/users` - List all users
- `GET /api/admin/boxes` - List all boxes
- `GET /api/admin/orders` - List all orders
- `PUT /api/admin/user/:id/balance` - Update user balance
- `PATCH /api/users/update-balance` - Update user balance (alternative)
- `POST /api/wallet/charge-service` - Charge service
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id` - Update quotation
- `DELETE /api/orders/:id` - Delete order
- `DELETE /api/boxes/:id` - Delete box

---

**Last Updated:** 2024-01-01
**Version:** 2.0.0
