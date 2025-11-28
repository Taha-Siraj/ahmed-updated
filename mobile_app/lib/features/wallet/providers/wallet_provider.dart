import 'package:flutter/foundation.dart';
import '../../../data/models/transaction_model.dart';
import '../../../data/mock_services/mock_wallet_service.dart';

class WalletProvider with ChangeNotifier {
  double _balance = 0.0;
  List<TransactionModel> _transactions = [];
  bool _isLoading = false;
  String? _error;

  double get balance => _balance;
  List<TransactionModel> get transactions => _transactions;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> loadWalletData() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _balance = await MockWalletService.getBalance();
      _transactions = await MockWalletService.getTransactions();
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> topUp(double amount) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final success = await MockWalletService.topUp(amount);
      if (success) {
        await loadWalletData();
      }
      return success;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
}

