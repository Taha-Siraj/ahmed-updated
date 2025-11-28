const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Package = require('../models/Package');
const Order = require('../models/Order');
const generateAccountNumber = require('../utils/generateAccountNumber');
const logger = require('../utils/logger');

dotenv.config();

const seed = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    logger.info('Connected to MongoDB');

    // Clear existing data (optional - comment out in production)
    if (process.env.CLEAR_DB === 'true') {
      await User.deleteMany({});
      await Package.deleteMany({});
      await Order.deleteMany({});
      logger.info('Cleared existing data');
    }

    // Create admin user
    const adminPhone = '+10000000000';
    let admin = await User.findOne({ phone: adminPhone });
    
    if (!admin) {
      admin = await User.create({
        firstName: 'Admin',
        lastName: 'User',
        phone: adminPhone,
        accountNumber: generateAccountNumber('Admin', 'User'),
        role: 'admin',
        walletBalance: 1000,
      });
      logger.info('Admin user created:', admin.accountNumber);
    } else {
      logger.info('Admin user already exists');
    }

    // Create warehouse user
    const warehousePhone = '+10000000001';
    let warehouse = await User.findOne({ phone: warehousePhone });
    
    if (!warehouse) {
      warehouse = await User.create({
        firstName: 'Warehouse',
        lastName: 'Staff',
        phone: warehousePhone,
        accountNumber: generateAccountNumber('Warehouse', 'Staff'),
        role: 'warehouse',
        walletBalance: 0,
      });
      logger.info('Warehouse user created:', warehouse.accountNumber);
    } else {
      logger.info('Warehouse user already exists');
    }

    // Create demo customers
    const customers = [];
    for (let i = 0; i < 3; i++) {
      const phone = `+92300123456${i}`;
      let customer = await User.findOne({ phone });
      
      if (!customer) {
        customer = await User.create({
          firstName: `Customer${i + 1}`,
          lastName: 'Demo',
          phone: phone,
          accountNumber: generateAccountNumber(`Customer${i + 1}`, 'Demo'),
          role: 'customer',
          walletBalance: 50 + (i * 25), // Different balances for testing
        });
        customers.push(customer);
        logger.info(`Customer ${i + 1} created:`, customer.accountNumber);
      } else {
        customers.push(customer);
      }
    }

    // Create demo packages
    if (customers.length > 0) {
      const statuses = ['pending', 'arrived', 'measured', 'cost_added', 'ready_to_ship', 'completed'];
      
      for (let i = 0; i < 5; i++) {
        const customer = customers[i % customers.length];
        const trackingNumber = `TRACK${Date.now()}${i}`;
        
        let package = await Package.findOne({ trackingNumber });
        
        if (!package) {
          package = await Package.create({
            userId: customer._id,
            trackingNumber: trackingNumber,
            externalImageUrl: `https://example.com/package${i}.jpg`,
            dimensions: {
              length: 10 + i * 2,
              width: 8 + i,
              height: 6 + i,
            },
            weight: 1.5 + i * 0.5,
            shippingCost: 10 + i * 5,
            status: statuses[i % statuses.length],
            pictureRequest: {
              requested: i % 2 === 0,
              paid: i % 2 === 0,
            },
            countRequest: {
              requested: i % 3 === 0,
              paid: i % 3 === 0,
            },
            totalItemsCount: i % 2 === 0 ? 5 + i : null,
          });
          logger.info(`Package ${i + 1} created:`, package.trackingNumber);
        }
      }
    }

    // Create demo orders
    if (customers.length > 0) {
      for (let i = 0; i < 3; i++) {
        const customer = customers[i % customers.length];
        const order = await Order.create({
          userId: customer._id,
          images: [`https://example.com/product${i}.jpg`],
          productLink: `https://example.com/product${i}`,
          description: `Demo product ${i + 1}`,
          quantity: 1 + i,
          requestedPrice: 20 + i * 10,
          status: i === 0 ? 'pending' : i === 1 ? 'quoted' : 'placed',
          quotedPrice: i > 0 ? 25 + i * 10 : null,
        });
        logger.info(`Order ${i + 1} created:`, order._id);
      }
    }

    logger.info('✅ Seeding completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seed();
