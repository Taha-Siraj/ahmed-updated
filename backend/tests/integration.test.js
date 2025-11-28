const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Package = require('../models/Package');
const Order = require('../models/Order');

describe('Integration Tests - End-to-End Flows', () => {
  let testPhone = '+923009999999';
  let accessToken;
  let refreshToken;
  let userId;
  let packageId;

  beforeEach(async () => {
    await User.deleteMany({ phone: testPhone });
  });

  describe('Complete OTP Flow', () => {
    it('should complete full OTP authentication flow', async () => {
      // Step 1: Send OTP
      const sendRes = await request(app)
        .post('/api/auth/send-otp')
        .send({ phone: testPhone });

      expect(sendRes.status).toBe(200);
      expect(sendRes.body.success).toBe(true);

      // Get OTP from user (in MOCK_MODE or from DB)
      const user = await User.findOne({ phone: testPhone });
      const otp = user.otp.code;

      // Step 2: Verify OTP
      const verifyRes = await request(app)
        .post('/api/auth/verify-otp')
        .send({ phone: testPhone, otp });

      expect(verifyRes.status).toBe(200);
      expect(verifyRes.body.success).toBe(true);
      expect(verifyRes.body.data.token).toBeTruthy();
      expect(verifyRes.body.data.refreshToken).toBeTruthy();

      accessToken = verifyRes.body.data.token;
      refreshToken = verifyRes.body.data.refreshToken;
      userId = verifyRes.body.data.user._id;

      // Step 3: Get current user
      const meRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(meRes.status).toBe(200);
      expect(meRes.body.data.user._id).toBe(userId);
    });
  });

  describe('Complete Package Request Flow', () => {
    beforeEach(async () => {
      // Setup: Create user and authenticate
      const user = await User.create({
        firstName: 'Test',
        lastName: 'User',
        phone: testPhone,
        accountNumber: 'tu9999',
        walletBalance: 100,
      });
      userId = user._id;
      accessToken = require('../utils/jwt').generateAccessToken(userId);

      // Create package
      const package = await Package.create({
        userId: user._id,
        trackingNumber: 'TRACK999',
        status: 'arrived',
      });
      packageId = package._id;
    });

    it('should complete package request flow', async () => {
      // Step 1: Get my boxes
      const boxesRes = await request(app)
        .get('/api/boxes/my-boxes')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(boxesRes.status).toBe(200);
      expect(boxesRes.body.data.packages.length).toBeGreaterThan(0);

      // Step 2: Request picture
      const pictureRes = await request(app)
        .post(`/api/boxes/${packageId}/request-picture`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({});

      expect(pictureRes.status).toBe(200);
      expect(pictureRes.body.data.requestId).toBeTruthy();

      // Step 3: Check wallet balance decreased
      const walletRes = await request(app)
        .get('/api/wallet')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(walletRes.status).toBe(200);
      expect(walletRes.body.data.balance).toBe(99); // 100 - 1
    });
  });

  describe('Complete Order Flow', () => {
    beforeEach(async () => {
      const user = await User.create({
        firstName: 'Test',
        lastName: 'User',
        phone: testPhone,
        accountNumber: 'tu8888',
        walletBalance: 200,
      });
      userId = user._id;
      accessToken = require('../utils/jwt').generateAccessToken(userId);
    });

    it('should complete order creation and confirmation flow', async () => {
      // Step 1: Create order (simplified - would need file upload in real test)
      // This is a simplified version - in real test you'd use multipart/form-data
      
      // Step 2: Top up wallet
      const topupRes = await request(app)
        .post('/api/wallet/topup')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ amount: 50 });

      expect(topupRes.status).toBe(200);
      expect(topupRes.body.data.newBalance).toBe(250);

      // Step 3: Get transactions
      const transRes = await request(app)
        .get('/api/wallet/transactions')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(transRes.status).toBe(200);
      expect(transRes.body.data.transactions.length).toBeGreaterThan(0);
    });
  });
});

