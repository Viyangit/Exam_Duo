# ExamDuo App

React Native (Expo) Android app built for the ExamDuo assignment.

## Features

- **Home tab** recreated from the Figma design. Course data is hard-coded and the other tabs are placeholders.
- **Enroll** opens https://examduo.ai/cat/practice in an in-app WebView. The `< home` header button and the Android back button return to Home.
- **Wi-Fi pop-up** shows "Connected to Wi-Fi Network" or "Not Connected to Wi-Fi Network" when Wi-Fi is switched on or off.

## Tech stack

Expo, TypeScript, React Navigation, react-native-webview, @react-native-community/netinfo, expo-linear-gradient

## Project structure

```
src/
  components/   Header, BannerCarousel, CourseCard, SelectionsCard
  screens/      HomeScreen, PracticeScreen, PlaceholderScreen
  navigation/   RootNavigator (bottom tabs + stack)
  hooks/        useWifiAlerts
  data/         hard-coded course data
  theme.ts      colors
```

## Run locally

```bash
npm install
npx expo run:android        # needs Android Studio / a device
```

## Build the APK

```bash
eas build -p android --profile preview
```

Or:

```bash
npx expo prebuild --platform android && cd android && ./gradlew assembleRelease
```

## APK

[Download APK](https://expo.dev/accounts/viyan23/projects/examduo/builds/76310cc7-e925-4b01-aa0e-c05bc5dc1a96)
