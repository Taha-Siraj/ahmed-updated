# Ababa Shipping - Flutter Mobile App

A complete, modern Flutter mobile application for Ababa Shipping with a beautiful UI/UX, smooth animations, and clean architecture.

## 🚀 Features

- **Authentication Flow**
  - Phone number login
  - OTP verification (Mock OTP: 1234)
  - User registration with auto-generated account number
  - Persistent login state

- **Three Main Sections**
  1. **Chinese Alibaba** - WebView integration to browse orderyy.com
  2. **My Box** - View ready-to-ship packages with details
  3. **Orderyy** - Submit new order requests and view quoted prices

- **Additional Features**
  - Wallet management with balance and transaction history
  - User profile with settings
  - Dark/Light mode support
  - Smooth animations and transitions
  - Responsive design for all screen sizes

## 📱 Screens

1. Splash Screen
2. Phone Login
3. OTP Verification
4. Registration
5. Home (3 service tiles)
6. My Box List
7. Package Details
8. Picture/Count Request Modals
9. Orderyy List
10. Orderyy Form
11. Wallet
12. Profile
13. WebView (Alibaba)

## 🏗️ Architecture

```
/lib
  /core
    - theme (AppTheme)
    - utils (Validators, AccountGenerator)
    - constants (AppConstants)
    - router (AppRouter with GoRouter)
  /data
    - models (User, Package, OrderRequest, Transaction)
    - mock_services (MockOTP, MockMyBox, MockOrderyy, MockWallet)
  /features
    /auth (Phone, OTP, Registration screens + AuthProvider)
    /home (Home screen, WebView + ThemeProvider)
    /my_box (List, Details + MyBoxProvider)
    /orderyy (List, Form + OrderyyProvider)
    /wallet (Wallet screen + WalletProvider)
    /profile (Profile screen)
  main.dart
```

## 🛠️ Setup Instructions

### Prerequisites

- Flutter SDK (3.0.0 or higher)
- Dart SDK
- Android Studio / Xcode (for mobile development)
- VS Code or Android Studio IDE

### Installation Steps

1. **Navigate to the mobile_app directory:**
   ```bash
   cd mobile_app
   ```

2. **Get Flutter dependencies:**
   ```bash
   flutter pub get
   ```

3. **Run the app:**
   ```bash
   flutter run
   ```

   Or select a specific device:
   ```bash
   flutter devices
   flutter run -d <device-id>
   ```

### For Android

- Ensure you have Android SDK installed
- Create an Android emulator or connect a physical device
- Run: `flutter run`

### For iOS (macOS only)

- Ensure you have Xcode installed
- Open iOS Simulator or connect an iPhone
- Run: `flutter run`

## 📦 Dependencies

- **provider** - State management
- **go_router** - Navigation
- **webview_flutter** - WebView for Alibaba section
- **image_picker** - Image selection for order requests
- **cached_network_image** - Image caching
- **shared_preferences** - Local storage
- **intl** - Date formatting
- **uuid** - ID generation

## 🎨 Design Features

- **Color Scheme**: Blue & White theme (Ababa brand colors)
- **UI Elements**: 
  - Rounded cards with shadows
  - Gradient buttons
  - Smooth animations
  - Modern icons
  - Clean typography

- **Dark Mode**: Fully supported with theme switching

## 🧪 Mock Data

All services use mock data:

- **Mock OTP**: Always `1234`
- **Mock Packages**: Pre-populated package list
- **Mock Orders**: Sample order requests with quoted prices
- **Mock Wallet**: Starting balance and transaction history

## 🔐 Authentication Flow

1. Enter phone number
2. Receive OTP (use `1234` for testing)
3. Verify OTP
4. Complete registration (First Name + Second Name)
5. Account number auto-generated (e.g., `am1234`)

## 📝 Usage Notes

- All data is stored locally using SharedPreferences
- No backend integration - everything is frontend only
- Images use placeholder URLs (in production, upload to server)
- WebView loads `https://www.orderyy.com`

## 🐛 Troubleshooting

**Issue: Dependencies not found**
```bash
flutter clean
flutter pub get
```

**Issue: Build errors**
```bash
flutter doctor
flutter pub upgrade
```

**Issue: WebView not loading**
- Check internet connection
- Ensure proper permissions in AndroidManifest.xml / Info.plist

## 📄 License

This is a frontend-only application built for Ababa Shipping.

## 👨‍💻 Development

The app follows clean architecture principles:
- Separation of concerns
- Provider pattern for state management
- Mock services for data simulation
- Reusable widgets
- Consistent theming

---

**Built with ❤️ using Flutter**

