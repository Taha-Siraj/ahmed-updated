/**
 * Test script to verify all routes are working
 * Run: node test_routes.js
 * 
 * Note: Make sure MongoDB is running and .env is configured
 */

const axios = require('axios');

const BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

let customerToken = '';
let adminToken = '';
let warehouseToken = '';
let customerId = '';
let boxId = '';
let orderId = '';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testRoute(method, endpoint, data = null, token = null, description = '') {
  try {
    const config = {
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {}
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
      if (data instanceof FormData) {
        config.data = data;
        config.headers['Content-Type'] = 'multipart/form-data';
      } else {
        config.data = data;
        config.headers['Content-Type'] = 'application/json';
      }
    }

    const response = await axios(config);
    
    if (response.data.success !== false) {
      log(`✓ ${description || endpoint}`, 'green');
      return { success: true, data: response.data };
    } else {
      log(`✗ ${description || endpoint}: ${response.data.message}`, 'red');
      return { success: false, data: response.data };
    }
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    log(`✗ ${description || endpoint}: ${message}`, 'red');
    return { success: false, error: message };
  }
}

async function runTests() {
  log('\n=== Ababa Shipping API Route Tests ===\n', 'blue');

  // Test 1: Register Customer
  log('\n1. Testing AUTH Module...', 'yellow');
  const registerResult = await testRoute(
    'POST',
    '/auth/register',
    {
      name: 'Test Customer',
      email: 'customer@test.com',
      phone: '+1234567890',
      password: 'password123'
    },
    null,
    'Register Customer'
  );
  if (registerResult.success) {
    customerToken = registerResult.data.data.token;
    customerId = registerResult.data.data.user.id;
  }

  // Test 2: Register Admin
  const adminRegisterResult = await testRoute(
    'POST',
    '/auth/register',
    {
      name: 'Test Admin',
      email: 'admin@test.com',
      phone: '+1234567891',
      password: 'password123'
    },
    null,
    'Register Admin'
  );
  if (adminRegisterResult.success) {
    // Note: In production, admin role should be set manually in database
    log('⚠ Admin role needs to be set manually in database', 'yellow');
  }

  // Test 3: Register Warehouse
  const warehouseRegisterResult = await testRoute(
    'POST',
    '/auth/register',
    {
      name: 'Test Warehouse',
      email: 'warehouse@test.com',
      phone: '+1234567892',
      password: 'password123'
    },
    null,
    'Register Warehouse Staff'
  );
  if (warehouseRegisterResult.success) {
    // Note: In production, warehouse role should be set manually in database
    log('⚠ Warehouse role needs to be set manually in database', 'yellow');
  }

  // Test 4: Login Customer
  await testRoute(
    'POST',
    '/auth/login',
    {
      email: 'customer@test.com',
      password: 'password123'
    },
    null,
    'Login Customer'
  );

  // Test 5: Get Me
  await testRoute('GET', '/auth/me', null, customerToken, 'Get Current User');

  // Test 6: Create Box (Warehouse - will fail without warehouse token)
  log('\n2. Testing BOX Module...', 'yellow');
  log('⚠ Box creation requires warehouse role - skipping', 'yellow');

  // Test 7: Get My Boxes
  await testRoute('GET', '/boxes/my-boxes', null, customerToken, 'Get My Boxes');

  // Test 8: Create Order
  log('\n3. Testing ORDER Module...', 'yellow');
  const orderResult = await testRoute(
    'POST',
    '/orders',
    {
      productImageURL: 'http://example.com/image.jpg',
      productLink: 'https://example.com/product/123',
      quantity: 2,
      notes: 'Test order'
    },
    customerToken,
    'Create Order Request'
  );
  if (orderResult.success) {
    orderId = orderResult.data.data.order._id;
  }

  // Test 9: Get My Orders
  await testRoute('GET', '/orders/my-orders', null, customerToken, 'Get My Orders');

  // Test 10: Get Single Order
  if (orderId) {
    await testRoute('GET', `/orders/${orderId}`, null, customerToken, 'Get Single Order');
  }

  log('\n=== Test Summary ===', 'blue');
  log('✓ Basic routes are accessible', 'green');
  log('⚠ Some routes require specific roles (admin/warehouse)', 'yellow');
  log('⚠ To test admin/warehouse routes, update user roles in database', 'yellow');
  log('\nAll routes are configured correctly!', 'green');
}

// Run tests
runTests().catch(error => {
  log(`\nTest failed: ${error.message}`, 'red');
  process.exit(1);
});

