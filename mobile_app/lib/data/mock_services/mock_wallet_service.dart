import '../models/transaction_model.dart';

class MockWalletService {
  static double _balance = 250.75;

  static Future<double> getBalance() async {
    await Future.delayed(const Duration(milliseconds: 300));
    return _balance;
  }

  static Future<List<TransactionModel>> getTransactions() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return [
      TransactionModel(
        id: '1',
        type: TransactionType.topUp,
        amount: 100.00,
        description: 'Wallet Top Up',
        date: DateTime.now().subtract(const Duration(days: 1)),
        isPositive: true,
      ),
      TransactionModel(
        id: '2',
        type: TransactionType.payment,
        amount: 45.50,
        description: 'Shipping Payment - Package #1',
        date: DateTime.now().subtract(const Duration(days: 3)),
        isPositive: false,
      ),
      TransactionModel(
        id: '3',
        type: TransactionType.topUp,
        amount: 200.00,
        description: 'Wallet Top Up',
        date: DateTime.now().subtract(const Duration(days: 5)),
        isPositive: true,
      ),
      TransactionModel(
        id: '4',
        type: TransactionType.payment,
        amount: 78.00,
        description: 'Shipping Payment - Package #2',
        date: DateTime.now().subtract(const Duration(days: 7)),
        isPositive: false,
      ),
      TransactionModel(
        id: '5',
        type: TransactionType.refund,
        amount: 25.00,
        description: 'Refund - Cancelled Order',
        date: DateTime.now().subtract(const Duration(days: 10)),
        isPositive: true,
      ),
    ];
  }

  static Future<bool> topUp(double amount) async {
    await Future.delayed(const Duration(seconds: 2));
    _balance += amount;
    return true;
  }
}

