# React Native Authentication Demo

> **Recruiter portfolio website:** [View Prashant's portfolio](https://pp1137.github.io/Portfolio/) — The project repository must be named `Portfolio` and GitHub Pages must be enabled with the GitHub Actions source.


A React Native demonstration app for exploring common mobile authentication flows across Android and iOS. The current implementation includes email/phone OTP screens, Google Sign-In integration, authenticated navigation, and a simple local mock authentication service.

> **Project status:** Demonstration / learning project. The OTP service is mocked in the app; this is not a production authentication backend.

## Features demonstrated

- Email or phone identifier validation
- OTP entry and resend countdown UI
- Local mock OTP verification using the documented test code
- Google Sign-In integration using `@react-native-google-signin/google-signin`
- Authentication state managed through React Context
- Session restoration and logout flow
- React Navigation stack switching based on authentication state
- Android SMS Retriever integration
- AsyncStorage persistence for this demo

## Tech stack

- React Native 0.82.1
- React 19.1.1
- TypeScript
- React Navigation 7
- React Context API and React Hooks
- AsyncStorage
- Google Sign-In for React Native
- react-native-otp-entry
- react-native-sms-retriever
- Jest

## Project structure

```text
src/
├── api/
│   └── mockApi.ts
├── context/
│   └── AuthContext.tsx
├── navigation/
│   └── AppNavigator.tsx
└── screens/
    ├── GoogleOAuthScreen.tsx
    ├── HomeScreen.tsx
    ├── LoginScreen.tsx
    └── OtpScreen.tsx
```

## Getting started

### Prerequisites

- Node.js 20 or later
- React Native development environment configured for Android and/or iOS
- Android Studio / Android SDK for Android builds
- Xcode and CocoaPods for iOS builds (macOS required)

### Install dependencies

```bash
npm install
```

For iOS, install CocoaPods dependencies:

```bash
cd ios
pod install
cd ..
```

### Run Metro

```bash
npm start
```

### Run Android

In a separate terminal:

```bash
npm run android
```

### Run iOS

In a separate terminal on macOS:

```bash
npm run ios
```

### Run tests

```bash
npm test
```

## Authentication flow

1. The user enters an email address or phone number.
2. The demo mock service stores a fixed test OTP (`123456`) in memory.
3. The OTP screen accepts a six-digit code and provides a resend countdown.
4. Successful mock verification returns a sample user and mock token.
5. The Auth Context stores the demo session and the navigator displays the Home screen.
6. Logout clears the local demo session.

Google Sign-In is a separate sign-in path and requires valid platform configuration in the Google/Firebase console and native project files.

## Important limitations and production considerations

This repository demonstrates client-side UI and integration patterns. Before using any part of it in a real application:

- The demo OTP is fixed at `123456` and is not secure. Replace `mockApi.ts` with a secure backend OTP service. OTP generation, expiry, attempt limits and verification must be enforced on the server.
- Do not treat the sample token or local AsyncStorage session as production authentication. Use a secure server-issued session and platform secure storage such as Keychain / Android Keystore-backed storage for sensitive credentials.
- Remove any logging of access tokens, ID tokens, OTP values or personal information.
- Configure Google Sign-In with the correct Android and iOS application identifiers, signing fingerprints and OAuth client configuration. OAuth client IDs are identifiers, not substitutes for server-side token validation.
- Review SMS permissions and Google Play policy requirements; prefer the SMS Retriever / consent flow appropriate to the use case.
- Add automated tests for validation, OTP expiry, rate limiting, navigation and authentication failure states.
- Never commit service-account keys, private certificates, signing keys, production tokens or environment secrets.

## About the author

Built as a React Native practice / demonstration project by **Prashant Padhariya**, a mobile developer with 7+ years of professional experience in React Native, Android, iOS, TypeScript, native integrations and real-time communication.

- GitHub: https://github.com/pp1137
- LinkedIn: https://linkedin.com/in/prashant-p-a84100106


## Try the mock OTP flow

For this local demonstration only, enter any valid email address or phone number and use **123456** on the OTP screen. The code is fixed, stored in memory, and must never be used as a real authentication mechanism.
