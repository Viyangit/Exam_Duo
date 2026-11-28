import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Header from '../components/Header';
import BannerCarousel from '../components/BannerCarousel';
import CourseCard from '../components/CourseCard';
import SelectionsCard from '../components/SelectionsCard';
import { PRACTICE_URL } from '../constants';
import { courses, filters } from '../data/courses';
import { colors, radius, spacing } from '../theme';
import type { RootStackParamList } from '../types';
import { Text } from '../ui/Text';

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<string>('All');

  const openPractice = (title?: string) => {
    navigation.navigate('Practice', { url: PRACTICE_URL, title });
  };

  const systemBottom = Math.max(
    insets.bottom,
    Platform.OS === 'android' ? 48 : 0,
  );
  const contentBottomPad = 68 + systemBottom + 32;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: contentBottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <View style={styles.bannerWrap}>
          <BannerCarousel
            onEnroll={() => openPractice('UTS-I Ultimate Test Series')}
          />
        </View>

        <Text style={styles.section}>Recommended for you</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chips}
        >
          {filters.map((value) => (
            <TouchableOpacity
              key={value}
              onPress={() => setFilter(value)}
              style={[styles.chip, filter === value && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  filter === value && styles.chipTextActive,
                ]}
              >
                {value}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEnroll={() => openPractice(course.title)}
          />
        ))}

        <Text style={[styles.section, styles.selectionsHeading]}>
          Our selections
        </Text>
        <SelectionsCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.lg,
  },
  bannerWrap: {
    marginTop: spacing.xl,
  },
  section: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  selectionsHeading: {
    marginTop: 28,
  },
  chips: {
    marginBottom: spacing.lg,
  },
  chip: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.md,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.chipText,
  },
  chipTextActive: {
    color: colors.primary,
  },
});
