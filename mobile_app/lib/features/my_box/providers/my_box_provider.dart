import 'package:flutter/foundation.dart';
import '../../../data/models/package_model.dart';
import '../../../data/mock_services/mock_my_box_service.dart';

class MyBoxProvider with ChangeNotifier {
  List<PackageModel> _packages = [];
  bool _isLoading = false;
  String? _error;

  List<PackageModel> get packages => _packages;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> loadPackages() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _packages = await MockMyBoxService.getPackages();
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> requestPicture(String packageId) async {
    try {
      final success = await MockMyBoxService.requestPicture(packageId);
      if (success) {
        await loadPackages();
      }
      return success;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> requestCount(String packageId) async {
    try {
      final success = await MockMyBoxService.requestCount(packageId);
      if (success) {
        await loadPackages();
      }
      return success;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }
}

