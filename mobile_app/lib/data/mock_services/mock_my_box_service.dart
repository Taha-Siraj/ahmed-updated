import '../models/package_model.dart';

class MockMyBoxService {
  static final List<PackageModel> _packages = [
    PackageModel(
      id: '1',
      imageUrl: 'https://via.placeholder.com/300x200?text=Package+1',
      length: 30.0,
      width: 20.0,
      height: 15.0,
      weight: 2.5,
      estimatedShippingCost: 45.50,
      status: PackageStatus.readyToShip,
      createdAt: DateTime.now().subtract(const Duration(days: 2)),
    ),
    PackageModel(
      id: '2',
      imageUrl: 'https://via.placeholder.com/300x200?text=Package+2',
      length: 40.0,
      width: 30.0,
      height: 25.0,
      weight: 5.0,
      estimatedShippingCost: 78.00,
      status: PackageStatus.readyToShip,
      createdAt: DateTime.now().subtract(const Duration(days: 5)),
    ),
    PackageModel(
      id: '3',
      imageUrl: 'https://via.placeholder.com/300x200?text=Package+3',
      length: 25.0,
      width: 20.0,
      height: 10.0,
      weight: 1.8,
      estimatedShippingCost: 35.00,
      status: PackageStatus.inTransit,
      createdAt: DateTime.now().subtract(const Duration(days: 10)),
    ),
  ];

  static Future<List<PackageModel>> getPackages() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return List.from(_packages);
  }

  static Future<PackageModel?> getPackageById(String id) async {
    await Future.delayed(const Duration(milliseconds: 300));
    try {
      return _packages.firstWhere((p) => p.id == id);
    } catch (e) {
      return null;
    }
  }

  static Future<bool> requestPicture(String packageId) async {
    await Future.delayed(const Duration(seconds: 1));
    final index = _packages.indexWhere((p) => p.id == packageId);
    if (index != -1) {
      _packages[index] = PackageModel(
        id: _packages[index].id,
        imageUrl: _packages[index].imageUrl,
        length: _packages[index].length,
        width: _packages[index].width,
        height: _packages[index].height,
        weight: _packages[index].weight,
        estimatedShippingCost: _packages[index].estimatedShippingCost,
        status: PackageStatus.pictureRequested,
        createdAt: _packages[index].createdAt,
      );
      return true;
    }
    return false;
  }

  static Future<bool> requestCount(String packageId) async {
    await Future.delayed(const Duration(seconds: 1));
    final index = _packages.indexWhere((p) => p.id == packageId);
    if (index != -1) {
      _packages[index] = PackageModel(
        id: _packages[index].id,
        imageUrl: _packages[index].imageUrl,
        length: _packages[index].length,
        width: _packages[index].width,
        height: _packages[index].height,
        weight: _packages[index].weight,
        estimatedShippingCost: _packages[index].estimatedShippingCost,
        status: PackageStatus.countRequested,
        createdAt: _packages[index].createdAt,
      );
      return true;
    }
    return false;
  }
}

