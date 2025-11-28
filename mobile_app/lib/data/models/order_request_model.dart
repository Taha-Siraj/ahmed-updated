class OrderRequestModel {
  final String id;
  final List<String> productImages;
  final String productLink;
  final String productDetails;
  final int quantity;
  final DateTime createdAt;
  final String status;
  final double? quotedPrice;

  OrderRequestModel({
    required this.id,
    required this.productImages,
    required this.productLink,
    required this.productDetails,
    required this.quantity,
    required this.createdAt,
    this.quotedPrice,
    this.status = 'Request Received',
  });
}

