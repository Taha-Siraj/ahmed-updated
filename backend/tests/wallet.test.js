const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const { generateAccessToken } = require('../utils/jwt');

describe('Wallet Endpoints', () => {
  let testUser;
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
  });

  describe('GET /api/wallet', () => {
    it('should return wallet balance', async () => {
      const res = await request(app)
        .get('/api/wallet')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.balance).toBe(100);
      expect(res.body.data.currency).toBe('USD');
    });
  });

  describe('POST /api/wallet/topup', () => {
    it('should top up wallet', async () => {
      const res = await request(app)
        .post('/api/wallet/topup')
        .set('Authorization', `Bearer ${token}`)
        .send({ amount: 50 });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.newBalance).toBe(150);

      // Verify transaction was created
      const transaction = await Transaction.findOne({
        userId: testUser._id,
        type: 'credit',
      });
      expect(transaction).toBeTruthy();
      expect(transaction.amount).toBe(50);
    });

    it('should handle idempotency key', async () => {
      const idempotencyKey = 'test-key-123';
      
      const res1 = await request(app)
        .post('/api/wallet/topup')
        .set('Authorization', `Bearer ${token}`)
        .set('Idempotency-Key', idempotencyKey)
        .send({ amount: 25 });

      const res2 = await request(app)
        .post('/api/wallet/topup')
        .set('Authorization', `Bearer ${token}`)
        .set('Idempotency-Key', idempotencyKey)
        .send({ amount: 25 });

      expect(res1.status).toBe(200);
      expect(res2.status).toBe(200);
      expect(res1.body.data.transactionId).toBe(res2.body.data.transactionId);
    });
  });

  describe('GET /api/wallet/transactions', () => {
    beforeEach(async () => {
      await Transaction.create([
        { userId: testUser._id, type: 'credit', amount: 50, reference: 'TEST1' },
        { userId: testUser._id, type: 'debit', amount: 20, reference: 'TEST2' },
      ]);
    });

    it('should return transactions', async () => {
      const res = await request(app)
        .get('/api/wallet/transactions')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.transactions.length).toBe(2);
    });

    it('should filter by type', async () => {
      const res = await request(app)
        .get('/api/wallet/transactions?type=credit')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.transactions.every(t => t.type === 'credit')).toBe(true);
    });
  });
});

