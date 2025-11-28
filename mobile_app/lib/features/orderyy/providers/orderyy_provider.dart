import 'package:flutter/foundation.dart';
import '../../../data/models/order_request_model.dart';
import '../../../data/mock_services/mock_orderyy_service.dart';

class OrderyyProvider with ChangeNotifier {
  List<OrderRequestModel> _requests = [];
  bool _isLoading = false;
  String? _error;

  List<OrderRequestModel> get requests => _requests;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> loadRequests() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _requests = await MockOrderyyService.getRequests();
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> submitRequest({
    required List<String> productImages,
    required String productLink,
    required String productDetails,
    required int quantity,
  }) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      await MockOrderyyService.submitRequest(
        productImages: productImages,
        productLink: productLink,
        productDetails: productDetails,
        quantity: quantity,
      );
      await loadRequests();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
}

