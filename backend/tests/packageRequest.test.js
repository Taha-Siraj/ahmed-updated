const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Package = require('../models/Package');
const PackageRequest = require('../models/PackageRequest');
const Transaction = require('../models/Transaction');
const { generateAccessToken } = require('../utils/jwt');

describe('Package Request Endpoints', () => {
  let testUser;
  let testPackage;
  let token;

  beforeEach(async () => {
    testUser = await User.create({
      firstName: 'Test',
      lastName: 'User',
      phone: '+923001234567',
      accountNumber: 'tu1234',
      walletBalance: 100,
    });
    token = generateAccessToken(testUser._id);

    testPackage = await Package.create({
      userId: testUser._id,
      trackingNumber: 'TRACK123',
      status: 'arrived',
      pictureRequest: { requested: false, paid: false },
      countRequest: { requested: false, paid: false },
    });
  });

  describe('POST /api/boxes/:id/request-picture', () => {
    it('should create picture request and deduct wallet', async () => {
      const res = await request(app)
        .post(`/api/boxes/${testPackage._id}/request-picture`)
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.requestId).toBeTruthy();
      expect(res.body.data.remainingBalance).toBe(99); // 100 - 1

      // Verify package was updated
      const updatedPackage = await Package.findById(testPackage._id);
      expect(updatedPackage.pictureRequest.requested).toBe(true);
      expect(updatedPackage.pictureRequest.paid).toBe(true);

      // Verify transaction was created
      const transaction = await Transaction.findOne({
        userId: testUser._id,
        type: 'debit',
      });
      expect(transaction).toBeTruthy();
      expect(transaction.amount).toBe(1);
    });

    it('should reject if insufficient balance', async () => {
      testUser.walletBalance = 0;
      await testUser.save();

      const res = await request(app)
        .post(`/api/boxes/${testPackage._id}/request-picture`)
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should reject if already requested', async () => {
      testPackage.pictureRequest = { requested: true, paid: true };
      await testPackage.save();

      const res = await request(app)
        .post(`/api/boxes/${testPackage._id}/request-picture`)
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/boxes/:id/request-count', () => {
    it('should create count request and deduct wallet', async () => {
      const res = await request(app)
        .post(`/api/boxes/${testPackage._id}/request-count`)
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const updatedPackage = await Package.findById(testPackage._id);
      expect(updatedPackage.countRequest.requested).toBe(true);
    });
  });
});

