import React from 'react';
import {
  TextInput as RNTextInput,
  Platform,
  StyleSheet,
  type TextInputProps,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { fonts, nunitoFamilyForWeight } from '../fonts';

function resolveStyle(style: StyleProp<TextStyle> | undefined) {
  const flat = StyleSheet.flatten(style) || {};
  const fontFamily =
    flat.fontFamily ?? nunitoFamilyForWeight(flat.fontWeight) ?? fonts.regular;

  return [
    {
      fontFamily,
      includeFontPadding: false,
      ...(Platform.OS === 'android' ? { fontWeight: undefined } : null),
    },
    style,
  ];
}

/** App-wide TextInput using Nunito. */
export function TextInput({
  style,
  allowFontScaling = false,
  maxFontSizeMultiplier = 1,
  ...rest
}: TextInputProps) {
  return (
    <RNTextInput
      {...rest}
      allowFontScaling={allowFontScaling}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={resolveStyle(style)}
    />
  );
}
