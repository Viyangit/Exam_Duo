import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import NetInfo, { type NetInfoStateType } from '@react-native-community/netinfo';

function isWifiConnected(
  type: NetInfoStateType,
  isConnected: boolean | null,
): boolean {
  return type === 'wifi' && Boolean(isConnected);
}

/**
 * Shows an alert when the device connects to or disconnects from Wi-Fi.
 * Skips the initial network state so launch does not trigger a false alert.
 */
export function useWifiAlerts() {
  const isReady = useRef(false);
  const wasOnWifi = useRef<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const onWifi = isWifiConnected(state.type, state.isConnected);

      if (!isReady.current) {
        wasOnWifi.current = onWifi;
        isReady.current = true;
        return;
      }

      if (wasOnWifi.current === onWifi) {
        return;
      }

      wasOnWifi.current = onWifi;
      Alert.alert(
        onWifi
          ? 'Connected to Wi-Fi Network'
          : 'Not Connected to Wi-Fi Network',
      );
    });

    return unsubscribe;
  }, []);
}
