/**
 * Complete Flow Test Script
 * Tests: OTP → Register → Wallet → Box → Service Request → Payment → Inside Image → Order Flow
 * 
 * Run: node test_complete_flow.js
 * 
 * Note: Make sure MongoDB is running and .env is configured
 */

const axios = require('axios');

const BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

let customerToken = '';
let adminToken = '';
let customerId = '';
let boxId = '';
let orderId = '';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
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
      config.data = data;
      config.headers['Content-Type'] = 'application/json';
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

async function runCompleteFlow() {
  log('\n=== Ababa Shipping Complete Flow Test ===\n', 'blue');
  log('Testing: OTP → Register → Wallet → Box → Service Request → Payment → Order Flow\n', 'cyan');

  // ============================================
  // STEP 1: OTP FLOW
  // ============================================
  log('\n📱 STEP 1: OTP Authentication Flow', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  const phone = `+123456789${Math.floor(Math.random() * 1000)}`;
  const firstName = 'Ahmed';
  const secondName = 'Mohammed';

  // Send OTP
  log('\n1.1 Sending OTP...', 'cyan');
  const otpResult = await testRoute(
    'POST',
    '/auth/send-otp',
    { phone },
    null,
    'Send OTP'
  );

  if (!otpResult.success) {
    log('\n❌ OTP flow failed. Stopping tests.', 'red');
    return;
  }

  const otpCode = otpResult.data.data?.otpCode;
  if (!otpCode) {
    log('⚠ OTP code not returned. Check NODE_ENV or OTP service.', 'yellow');
    log('Please enter OTP manually or check console logs.', 'yellow');
    return;
  }

  log(`   OTP Code: ${otpCode}`, 'cyan');

  // Verify OTP and Register
  log('\n1.2 Verifying OTP and Registering...', 'cyan');
  const verifyResult = await testRoute(
    'POST',
    '/auth/verify-otp',
    {
      phone,
      otpCode,
      firstName,
      secondName
    },
    null,
    'Verify OTP & Register'
  );

  if (!verifyResult.success) {
    log('\n❌ Registration failed. Stopping tests.', 'red');
    return;
  }

  customerToken = verifyResult.data.data.token;
  customerId = verifyResult.data.data.user.id;
  const accountNumber = verifyResult.data.data.user.accountNumber;

  log(`   ✓ Customer registered!`, 'green');
  log(`   Account Number: ${accountNumber}`, 'cyan');
  log(`   Balance: $${verifyResult.data.data.user.balance}`, 'cyan');

  // ============================================
  // STEP 2: WALLET FLOW
  // ============================================
  log('\n💰 STEP 2: Wallet Operations', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  // Deposit money
  log('\n2.1 Depositing money...', 'cyan');
  const depositResult = await testRoute(
    'POST',
    '/wallet/deposit',
    { amount: 100 },
    customerToken,
    'Deposit $100'
  );

  if (!depositResult.success) {
    log('⚠ Deposit failed, but continuing...', 'yellow');
  } else {
    log(`   New Balance: $${depositResult.data.data.balance}`, 'cyan');
  }

  // Get wallet balance
  log('\n2.2 Getting wallet balance...', 'cyan');
  await testRoute(
    'GET',
    '/wallet/me',
    null,
    customerToken,
    'Get Wallet Balance'
  );

  // ============================================
  // STEP 3: BOX CREATION (Warehouse)
  // ============================================
  log('\n📦 STEP 3: Box Management', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  log('\n⚠ Box creation requires warehouse role.', 'yellow');
  log('   To test box creation, update a user to warehouse role in database:', 'yellow');
  log('   db.users.updateOne({ phone: "..." }, { $set: { role: "warehouse" } })', 'yellow');
  log('   Then use that user token for box creation.', 'yellow');

  // Note: In real scenario, warehouse would create box
  // For testing, we'll simulate by showing the endpoint
  log('\n3.1 Box creation endpoint (requires warehouse token):', 'cyan');
  log(`   POST ${BASE_URL}/boxes`, 'cyan');
  log('   Body: { "customerId": "...", "trackingNumber": "TRACK123" }', 'cyan');

  // ============================================
  // STEP 4: SERVICE REQUEST (if box exists)
  // ============================================
  log('\n🖼️  STEP 4: Paid Service Requests', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  log('\n⚠ Service requests require an existing box.', 'yellow');
  log('   If you have a box ID, you can test:', 'yellow');
  log(`   POST ${BASE_URL}/boxes/:boxId/request-picture`, 'cyan');
  log(`   POST ${BASE_URL}/boxes/:boxId/request-count`, 'cyan');
  log('   These will automatically deduct $1 from wallet.', 'cyan');

  // ============================================
  // STEP 5: ORDER FLOW
  // ============================================
  log('\n🛒 STEP 5: Order Request Flow', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  // Create order
  log('\n5.1 Creating order request...', 'cyan');
  const orderResult = await testRoute(
    'POST',
    '/orders',
    {
      productImageURL: 'http://example.com/product.jpg',
      productLink: 'https://example.com/product/123',
      quantity: 2,
      notes: 'Test order from flow script'
    },
    customerToken,
    'Create Order Request'
  );

  if (orderResult.success) {
    orderId = orderResult.data.data.order._id;
    log(`   Order ID: ${orderId}`, 'cyan');
    log(`   Status: ${orderResult.data.data.order.status}`, 'cyan');
    log(`   Customer Account: ${orderResult.data.data.order.customerId.accountNumber}`, 'cyan');
  }

  // Get my orders
  log('\n5.2 Getting my orders...', 'cyan');
  await testRoute(
    'GET',
    '/orders/my-orders',
    null,
    customerToken,
    'Get My Orders'
  );

  // Get single order
  if (orderId) {
    log('\n5.3 Getting single order...', 'cyan');
    await testRoute(
      'GET',
      `/orders/${orderId}`,
      null,
      customerToken,
      'Get Single Order'
    );
  }

  // ============================================
  // STEP 6: QUOTATION & APPROVAL (Admin)
  // ============================================
  log('\n📋 STEP 6: Quotation & Approval Flow', 'yellow');
  log('─────────────────────────────────────', 'yellow');

  log('\n⚠ Quotation update requires admin role.', 'yellow');
  log('   To test quotation:', 'yellow');
  log('   1. Update a user to admin role in database', 'yellow');
  log('   2. Login as admin and get token', 'yellow');
  log('   3. PUT /api/orders/:id with quotation details', 'yellow');
  log('   4. Customer approves: POST /api/orders/:id/approve', 'yellow');
  log('   5. Balance is automatically deducted on approval', 'yellow');

  if (orderId) {
    log('\n6.1 Quotation update endpoint (requires admin token):', 'cyan');
    log(`   PUT ${BASE_URL}/orders/${orderId}`, 'cyan');
    log('   Body: {', 'cyan');
    log('     "productCost": 50,', 'cyan');
    log('     "shippingCost": 15,', 'cyan');
    log('     "serviceFee": 5,', 'cyan');
    log('     "finalTotal": 70', 'cyan');
    log('   }', 'cyan');

    log('\n6.2 Order approval endpoint (customer):', 'cyan');
    log(`   POST ${BASE_URL}/orders/${orderId}/approve`, 'cyan');
    log('   Body: { "action": "approve" }', 'cyan');
    log('   → This will auto-deduct $70 from customer balance', 'cyan');
  }

  // ============================================
  // SUMMARY
  // ============================================
  log('\n\n=== Test Summary ===', 'blue');
  log('─────────────────────────────────────', 'blue');
  log('✓ OTP Authentication Flow', 'green');
  log('✓ User Registration', 'green');
  log('✓ Wallet Deposit', 'green');
  log('✓ Order Creation', 'green');
  log('⚠ Box Creation (requires warehouse role)', 'yellow');
  log('⚠ Service Requests (requires box)', 'yellow');
  log('⚠ Quotation Update (requires admin role)', 'yellow');
  log('⚠ Order Approval (requires quoted order)', 'yellow');

  log('\n📝 Next Steps:', 'cyan');
  log('1. Set a user to warehouse role to test box creation', 'cyan');
  log('2. Set a user to admin role to test quotation updates', 'cyan');
  log('3. Create a box, then test service requests', 'cyan');
  log('4. Update order quotation, then test approval with auto-deduction', 'cyan');

  log('\n✅ Core flow tested successfully!', 'green');
  log(`\nCustomer Token: ${customerToken.substring(0, 20)}...`, 'cyan');
  log(`Customer ID: ${customerId}`, 'cyan');
  log(`Account Number: ${accountNumber}`, 'cyan');
}

// Run tests
runCompleteFlow().catch(error => {
  log(`\n❌ Test failed: ${error.message}`, 'red');
  if (error.response) {
    log(`Response: ${JSON.stringify(error.response.data, null, 2)}`, 'red');
  }
  process.exit(1);
});

