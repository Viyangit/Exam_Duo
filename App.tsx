import React, { useEffect } from 'react';
import { StyleSheet, Text as RNText, TextInput as RNTextInput } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { nunitoFontMap } from './src/fonts';
import RootNavigator from './src/navigation/RootNavigator';
import { useWifiAlerts } from './src/hooks/useWifiAlerts';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Splash may already be hidden in some environments.
});

// Lock system font scaling for any raw RN Text/TextInput (icons labels, libs).
// Keeps every APK install matching the design, regardless of phone Font size.
const textDefaults = RNText as typeof RNText & {
  defaultProps?: { allowFontScaling?: boolean; maxFontSizeMultiplier?: number };
};
const inputDefaults = RNTextInput as typeof RNTextInput & {
  defaultProps?: { allowFontScaling?: boolean; maxFontSizeMultiplier?: number };
};
textDefaults.defaultProps = {
  ...textDefaults.defaultProps,
  allowFontScaling: false,
  maxFontSizeMultiplier: 1,
};
inputDefaults.defaultProps = {
  ...inputDefaults.defaultProps,
  allowFontScaling: false,
  maxFontSizeMultiplier: 1,
};

function AppContent() {
  useWifiAlerts();

  return (
    <>
      <RootNavigator />
      <StatusBar style="dark" />
    </>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts(nunitoFontMap);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
