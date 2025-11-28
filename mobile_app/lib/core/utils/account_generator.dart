import 'dart:math';

class AccountGenerator {
  static String generateAccountNumber(String firstName, String secondName) {
    if (firstName.isEmpty || secondName.isEmpty) {
      return 'user${Random().nextInt(10000).toString().padLeft(4, '0')}';
    }
    
    final firstLetter = firstName[0].toLowerCase();
    final secondLetter = secondName[0].toLowerCase();
    final randomDigits = Random().nextInt(10000).toString().padLeft(4, '0');
    
    return '$firstLetter$secondLetter$randomDigits';
  }
}

