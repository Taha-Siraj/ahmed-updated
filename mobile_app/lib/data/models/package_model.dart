enum PackageStatus {
  readyToShip,
  inTransit,
  delivered,
  pictureRequested,
  countRequested,
}

class PackageModel {
  final String id;
  final String imageUrl;
  final double length;
  final double width;
  final double height;
  final double weight;
  final double estimatedShippingCost;
  final PackageStatus status;
  final DateTime createdAt;

  PackageModel({
    required this.id,
    required this.imageUrl,
    required this.length,
    required this.width,
    required this.height,
    required this.weight,
    required this.estimatedShippingCost,
    required this.status,
    required this.createdAt,
  });

  String get dimensions => '${length}cm × ${width}cm × ${height}cm';
  String get weightText => '${weight}kg';
  String get statusText {
    switch (status) {
      case PackageStatus.readyToShip:
        return 'Ready to Ship';
      case PackageStatus.inTransit:
        return 'In Transit';
      case PackageStatus.delivered:
        return 'Delivered';
      case PackageStatus.pictureRequested:
        return 'Picture Request Sent';
      case PackageStatus.countRequested:
        return 'Count Request Sent';
    }
  }
}

