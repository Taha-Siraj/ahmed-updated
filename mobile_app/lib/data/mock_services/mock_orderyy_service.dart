import '../models/order_request_model.dart';

class MockOrderyyService {
  static final List<OrderRequestModel> _requests = [
    OrderRequestModel(
      id: '1',
      productImages: ['https://via.placeholder.com/200?text=Product+1'],
      productLink: 'https://example.com/product1',
      productDetails: 'High-quality wireless headphones with noise cancellation',
      quantity: 2,
      quotedPrice: 89.99,
      createdAt: DateTime.now().subtract(const Duration(days: 3)),
    ),
    OrderRequestModel(
      id: '2',
      productImages: ['https://via.placeholder.com/200?text=Product+2'],
      productLink: 'https://example.com/product2',
      productDetails: 'Smart watch with fitness tracking features',
      quantity: 1,
      quotedPrice: 149.99,
      createdAt: DateTime.now().subtract(const Duration(days: 1)),
    ),
  ];

  static Future<List<OrderRequestModel>> getRequests() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return List.from(_requests);
  }

  static Future<OrderRequestModel> submitRequest({
    required List<String> productImages,
    required String productLink,
    required String productDetails,
    required int quantity,
  }) async {
    await Future.delayed(const Duration(seconds: 2));
    
    final newRequest = OrderRequestModel(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      productImages: productImages,
      productLink: productLink,
      productDetails: productDetails,
      quantity: quantity,
      createdAt: DateTime.now(),
    );
    
    _requests.insert(0, newRequest);
    return newRequest;
  }
}

