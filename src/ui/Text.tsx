import React from 'react';
import {
  Text as RNText,
  Platform,
  StyleSheet,
  type TextProps,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { nunitoFamilyForWeight } from '../fonts';

function resolveStyle(style: StyleProp<TextStyle> | undefined) {
  const flat = StyleSheet.flatten(style) || {};
  const fontFamily =
    flat.fontFamily ?? nunitoFamilyForWeight(flat.fontWeight);

  return [
    {
      fontFamily,
      // Same metrics on every Android OEM / font-size setting
      includeFontPadding: false,
      ...(Platform.OS === 'android' ? { fontWeight: undefined } : null),
    },
    style,
  ];
}

/**
 * App-wide Text — maps fontWeight to the correct Nunito file.
 * Font scaling is off by default so layouts match the design across devices.
 */
export function Text({
  style,
  allowFontScaling = false,
  maxFontSizeMultiplier = 1,
  ...props
}: TextProps) {
  return (
    <RNText
      {...props}
      allowFontScaling={allowFontScaling}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={resolveStyle(style)}
    />
  );
}
