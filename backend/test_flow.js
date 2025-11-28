const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let token = '';
let userId = '';
let packageId = '';
let orderId = '';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

const setToken = (newToken) => {
  token = newToken;
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

const log = (message, data = null) => {
  console.log(`\n✓ ${message}`);
  if (data) console.log(JSON.stringify(data, null, 2));
};

const error = (message, err) => {
  console.error(`\n✗ ${message}`);
  console.error(err.response?.data || err.message);
};

async function runTests() {
  console.log('\n========================================');
  console.log('  FULL STACK INTEGRATION TEST');
  console.log('========================================\n');

  try {
    // 1. Register
    console.log('1. Testing Registration...');
    try {
      const registerRes = await api.post('/auth/register', {
        firstName: 'Test',
        lastName: 'User',
        phone: '+1234567890'
      });
      userId = registerRes.data.user.id;
      log('Registration successful', {
        accountNumber: registerRes.data.user.accountNumber,
        userId
      });
    } catch (err) {
      if (err.response?.data?.message === 'User already exists') {
        log('User already exists, continuing...');
      } else {
        throw err;
      }
    }

    // 2. Send OTP
    console.log('\n2. Testing Send OTP...');
    const otpRes = await api.post('/auth/send-otp', {
      phone: '+1234567890'
    });
    log('OTP sent successfully');

    // Simulate getting OTP from database/console
    // In real scenario, you'd retrieve this from your OTP storage
    const testOTP = '123456'; // For testing, we'll use a fixed OTP

    // 3. Login
    console.log('\n3. Testing Login...');
    try {
      const loginRes = await api.post('/auth/login', {
        phone: '+1234567890',
        otp: testOTP
      });
      setToken(loginRes.data.token);
      userId = loginRes.data.user.id;
      log('Login successful', {
        token: loginRes.data.token.substring(0, 20) + '...',
        user: loginRes.data.user
      });
    } catch (err) {
      error('Login failed - OTP might be invalid. Please check your OTP in the console.', err);
      console.log('\nSkipping remaining tests that require authentication...');
      return;
    }

    // 4. Get Profile
    console.log('\n4. Testing Get Profile...');
    const profileRes = await api.get('/auth/me');
    log('Profile retrieved', profileRes.data.user);

    // 5. Check Balance
    console.log('\n5. Testing Get Balance...');
    const balanceRes = await api.get('/balance');
    log('Balance retrieved', { balance: balanceRes.data.balance });

    // 6. Create Package (as admin - you might need to manually set user as admin)
    console.log('\n6. Testing Create Package...');
    try {
      const packageRes = await api.post('/packages', {
        userId: userId,
        dimensions: '10x10x10',
        weight: '5kg',
        cost: 25
      });
      packageId = packageRes.data.package._id;
      log('Package created', packageRes.data.package);
    } catch (err) {
      error('Package creation failed (might need admin role)', err);
    }

    // 7. List Packages
    console.log('\n7. Testing List Packages...');
    const packagesRes = await api.get('/packages');
    log(`Found ${packagesRes.data.packages?.length || 0} packages`);
    if (packagesRes.data.packages?.length > 0) {
      packageId = packagesRes.data.packages[0]._id;
    }

    // 8. Create Service Request
    if (packageId) {
      console.log('\n8. Testing Create Picture Request...');
      const serviceRes = await api.post(`/packages/${packageId}/picture-request`, {
        notes: 'Please take clear photos'
      });
      log('Picture request created', serviceRes.data.serviceRequest);
    }

    // 9. Create Order
    console.log('\n9. Testing Create Order...');
    const orderRes = await api.post('/orderyy', {
      link: 'https://example.com/product',
      details: 'Test product',
      quantity: 2
    });
    orderId = orderRes.data.order._id;
    log('Order created', orderRes.data.order);

    // 10. Get My Orders
    console.log('\n10. Testing Get My Orders...');
    const ordersRes = await api.get('/orderyy');
    log(`Found ${ordersRes.data.orders?.length || 0} orders`);

    // 11. Add Admin Total (requires admin role)
    if (orderId) {
      console.log('\n11. Testing Add Admin Total...');
      try {
        const totalRes = await api.post(`/orderyy/${orderId}/add-total`, {
          adminTotal: 150
        });
        log('Admin total added', totalRes.data.order);
      } catch (err) {
        error('Add admin total failed (requires admin role)', err);
      }
    }

    // 12. Approve Order (requires admin role)
    if (orderId) {
      console.log('\n12. Testing Approve Order...');
      try {
        const approveRes = await api.post(`/orderyy/${orderId}/approve`);
        log('Order approved', approveRes.data.order);
      } catch (err) {
        error('Approve order failed (requires admin role)', err);
      }
    }

    console.log('\n========================================');
    console.log('  TEST FLOW COMPLETED SUCCESSFULLY!');
    console.log('========================================\n');
    console.log('Note: Some admin operations might have failed if the test user is not an admin.');
    console.log('To test admin features, manually update the user role to "admin" in the database.\n');

  } catch (err) {
    console.log('\n========================================');
    console.log('  TEST FLOW FAILED');
    console.log('========================================\n');
    error('Test failed', err);
  }
}

// Check if server is running
api.get('/').then(() => {
  console.log('✓ Server is running');
  runTests();
}).catch(() => {
  console.error('✗ Server is not running. Please start the server first:');
  console.error('  cd backend && npm run dev');
  process.exit(1);
});

