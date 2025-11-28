import '../../core/constants/app_constants.dart';

class MockOTPService {
  static Future<bool> sendOTP(String phoneNumber) async {
    // Simulate API delay
    await Future.delayed(const Duration(seconds: 2));
    return true;
  }

  static Future<bool> verifyOTP(String phoneNumber, String otp) async {
    // Simulate API delay
    await Future.delayed(const Duration(seconds: 1));
    // Mock OTP is always 1234
    return otp == AppConstants.mockOTP;
  }
}

