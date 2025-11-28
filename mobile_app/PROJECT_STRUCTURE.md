# Ababa Shipping - Project Structure

## 📁 Complete File Structure

```
mobile_app/
├── lib/
│   ├── main.dart                          # App entry point
│   ├── core/
│   │   ├── theme/
│   │   │   └── app_theme.dart            # Light/Dark theme definitions
│   │   ├── utils/
│   │   │   ├── account_generator.dart    # Account number generation
│   │   │   └── validators.dart           # Form validation utilities
│   │   ├── constants/
│   │   │   └── app_constants.dart        # App-wide constants
│   │   └── router/
│   │       └── app_router.dart           # GoRouter configuration + Splash
│   ├── data/
│   │   ├── models/
│   │   │   ├── user_model.dart           # User data model
│   │   │   ├── package_model.dart        # Package/Box model
│   │   │   ├── order_request_model.dart   # Order request model
│   │   │   └── transaction_model.dart    # Transaction model
│   │   └── mock_services/
│   │       ├── mock_otp_service.dart     # Mock OTP service
│   │       ├── mock_my_box_service.dart  # Mock package service
│   │       ├── mock_orderyy_service.dart # Mock order service
│   │       └── mock_wallet_service.dart   # Mock wallet service
│   ├── features/
│   │   ├── auth/
│   │   │   ├── providers/
│   │   │   │   └── auth_provider.dart    # Authentication state
│   │   │   └── screens/
│   │   │       ├── phone_login_screen.dart
│   │   │       ├── otp_verification_screen.dart
│   │   │       └── registration_screen.dart
│   │   ├── home/
│   │   │   ├── providers/
│   │   │   │   └── theme_provider.dart    # Theme state management
│   │   │   └── screens/
│   │   │       ├── home_screen.dart       # Main home with 3 tiles
│   │   │       └── webview_screen.dart    # Alibaba WebView
│   │   ├── my_box/
│   │   │   ├── providers/
│   │   │   │   └── my_box_provider.dart   # Package state
│   │   │   └── screens/
│   │   │       ├── my_box_list_screen.dart
│   │   │       └── package_details_screen.dart
│   │   ├── orderyy/
│   │   │   ├── providers/
│   │   │   │   └── orderyy_provider.dart  # Order state
│   │   │   └── screens/
│   │   │       ├── orderyy_list_screen.dart
│   │   │       └── orderyy_form_screen.dart
│   │   ├── wallet/
│   │   │   ├── providers/
│   │   │   │   └── wallet_provider.dart   # Wallet state
│   │   │   └── screens/
│   │   │       └── wallet_screen.dart
│   │   └── profile/
│   │       └── screens/
│   │           └── profile_screen.dart
│   └── widgets/                            # (Future: reusable widgets)
├── android/                                # Android configuration
├── ios/                                    # iOS configuration (to be created)
├── pubspec.yaml                           # Dependencies
├── README.md                              # Setup instructions
└── .gitignore                             # Git ignore rules
```

## 🎯 Key Components

### State Management (Provider)
- **AuthProvider**: Handles authentication, OTP, registration
- **MyBoxProvider**: Manages package list and requests
- **OrderyyProvider**: Manages order requests
- **WalletProvider**: Manages wallet balance and transactions
- **ThemeProvider**: Manages light/dark mode

### Navigation (GoRouter)
- Declarative routing with authentication guards
- Deep linking support
- Query parameters for data passing

### Mock Services
All services return dummy data:
- **MockOTPService**: Always accepts OTP "1234"
- **MockMyBoxService**: Pre-populated packages
- **MockOrderyyService**: Sample order requests
- **MockWalletService**: Starting balance $250.75

## 🔄 User Flow

1. **Splash** → Check auth → **Phone Login** or **Home**
2. **Phone Login** → **OTP Verification** → **Registration** → **Home**
3. **Home** → Choose service:
   - **Alibaba** → WebView
   - **My Box** → Package List → Package Details
   - **Orderyy** → Order List → New Order Form
4. **Bottom Nav** → Wallet / Profile

## 🎨 Design System

- **Primary Colors**: Blue (#1E3A8A, #3B82F6)
- **Accent**: Light Blue (#60A5FA)
- **Status**: Success (Green), Warning (Orange), Error (Red)
- **Typography**: Material 3 text theme
- **Components**: Rounded cards, gradient buttons, shadows

## 📱 Screen Breakdown

### Authentication (3 screens)
- Phone input with validation
- OTP input (4 digits, auto-verify)
- Registration (First + Second name)

### Home (1 screen)
- 3 service cards with gradients
- Bottom navigation
- App bar with profile icon

### My Box (2 screens)
- List: Package cards with image, dimensions, weight, status
- Details: Full package info + action buttons

### Orderyy (2 screens)
- List: Order requests with quoted prices
- Form: Image picker, product link, details, quantity

### Wallet (1 screen)
- Balance card (gradient)
- Top Up / History buttons
- Recent transactions list

### Profile (1 screen)
- User info card
- Settings (Dark mode toggle)
- Logout button

## 🚀 Running the App

```bash
cd mobile_app
flutter pub get
flutter run
```

## 📝 Notes

- All data persists locally (SharedPreferences)
- No backend required - fully frontend
- Images use placeholder URLs
- Mock OTP: 1234
- Account numbers auto-generated (e.g., "am1234")

---

**Ready to run!** 🎉

