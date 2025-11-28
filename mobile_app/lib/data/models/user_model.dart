class UserModel {
  final String id;
  final String phoneNumber;
  final String firstName;
  final String secondName;
  final String accountNumber;
  final DateTime createdAt;

  UserModel({
    required this.id,
    required this.phoneNumber,
    required this.firstName,
    required this.secondName,
    required this.accountNumber,
    required this.createdAt,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'phoneNumber': phoneNumber,
      'firstName': firstName,
      'secondName': secondName,
      'accountNumber': accountNumber,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'],
      phoneNumber: json['phoneNumber'],
      firstName: json['firstName'],
      secondName: json['secondName'],
      accountNumber: json['accountNumber'],
      createdAt: DateTime.parse(json['createdAt']),
    );
  }
}

