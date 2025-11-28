const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const { generateAccessToken } = require('../utils/jwt');

describe('Auth Endpoints', () => {
  let testUser;
  let testPhone = '+923001234567';

  beforeEach(async () => {
    // Clean up test user
    await User.deleteMany({ phone: testPhone });
  });

  describe('POST /api/auth/send-otp', () => {
    it('should send OTP to new user', async () => {
      const res = await request(app)
        .post('/api/auth/send-otp')
        .send({ phone: testPhone });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toContain('OTP sent');

      const user = await User.findOne({ phone: testPhone });
      expect(user).toBeTruthy();
      expect(user.otp.code).toBeTruthy();
      expect(user.otp.expiresAt).toBeTruthy();
    });

    it('should return OTP in MOCK_MODE', async () => {
      process.env.MOCK_MODE = 'true';
      const res = await request(app)
        .post('/api/auth/send-otp')
        .send({ phone: testPhone });

      expect(res.status).toBe(200);
      expect(res.body.data.otp).toBeTruthy();
      process.env.MOCK_MODE = 'false';
    });

    it('should validate phone format', async () => {
      const res = await request(app)
        .post('/api/auth/send-otp')
        .send({ phone: 'invalid' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/verify-otp', () => {
    beforeEach(async () => {
      testUser = await User.create({
        firstName: 'Test',
        lastName: 'User',
        phone: testPhone,
        accountNumber: 'tu1234',
        walletBalance: 0,
        otp: {
          code: '123456',
          expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      });
    });

    it('should verify OTP and return tokens', async () => {
      const res = await request(app)
        .post('/api/auth/verify-otp')
        .send({ phone: testPhone, otp: '123456' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeTruthy();
      expect(res.body.data.refreshToken).toBeTruthy();
      expect(res.body.data.user).toBeTruthy();
      expect(res.body.data.user.accountNumber).toBe('tu1234');

      // Verify OTP is cleared
      const user = await User.findById(testUser._id);
      expect(user.otp.code).toBeNull();
    });

    it('should reject invalid OTP', async () => {
      const res = await request(app)
        .post('/api/auth/verify-otp')
        .send({ phone: testPhone, otp: '000000' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should reject expired OTP', async () => {
      testUser.otp.expiresAt = new Date(Date.now() - 1000);
      await testUser.save();

      const res = await request(app)
        .post('/api/auth/verify-otp')
        .send({ phone: testPhone, otp: '123456' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/auth/me', () => {
    beforeEach(async () => {
      testUser = await User.create({
        firstName: 'Test',
        lastName: 'User',
        phone: testPhone,
        accountNumber: 'tu1234',
        walletBalance: 100,
      });
    });

    it('should return current user with valid token', async () => {
      const token = generateAccessToken(testUser._id);
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.accountNumber).toBe('tu1234');
    });

    it('should reject request without token', async () => {
      const res = await request(app)
        .get('/api/auth/me');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});

