import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { assets } from '../constants';
import { colors, radius, spacing } from '../theme';
import { Text } from '../ui/Text';
import { TextInput } from '../ui/TextInput';

export default function Header() {
  return (
    <View>
      <View style={styles.row}>
        <Image source={assets.avatar} style={styles.avatar} />
        <View style={styles.greeting}>
          <Text style={styles.hi}>Hi, Harsh</Text>
          <View style={styles.row}>
            <Text style={styles.target}>JEE Main · Target 2027 </Text>
            <Ionicons name="chevron-down" size={14} color={colors.primary} />
          </View>
        </View>
        <Image
          source={assets.cart}
          style={[styles.icon, styles.cart, { tintColor: colors.text }]}
        />
        <Image
          source={assets.bell}
          style={[styles.icon, { tintColor: colors.text }]}
        />
      </View>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput
          placeholder="Search courses, test series"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  greeting: {
    flex: 1,
    marginLeft: spacing.md,
  },
  hi: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.text,
  },
  target: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  cart: {
    marginRight: 18,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.searchBg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 48,
    marginTop: 10,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
});
