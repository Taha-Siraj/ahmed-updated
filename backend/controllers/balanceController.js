const User = require('../models/User');

exports.getBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addBalance = async (req, res) => {
  try {
    const { amount } = req.body;

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be positive' });
    }

    const user = await User.findById(req.user.id);
    user.balance += amount;
    await user.save();

    res.status(200).json({ success: true, balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deductBalance = async (req, res) => {
  try {
    const { amount } = req.body;

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be positive' });
    }

    const user = await User.findById(req.user.id);

    if (user.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    user.balance -= amount;
    await user.save();

    res.status(200).json({ success: true, balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

