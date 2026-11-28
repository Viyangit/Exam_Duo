import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { selectionYears, toppers } from '../data/courses';
import { colors, radius, spacing } from '../theme';
import type { ExamTrack, Topper } from '../types';
import { Text } from '../ui/Text';

const EXAM_TRACKS: ExamTrack[] = ['JEE Main', 'JEE Advanced'];

function TopperChip({ item }: { item: Topper }) {
  return (
    <View style={styles.topper}>
      <Image source={item.image} style={styles.topperAvatar} />
      <View style={styles.topperCopy}>
        <Text style={styles.topperName}>{item.name}</Text>
        <Text style={styles.topperExam}>{item.exam}</Text>
      </View>
      <View style={styles.air}>
        <Text style={styles.airText}>{item.rank}</Text>
      </View>
    </View>
  );
}

export default function SelectionsCard() {
  const [exam, setExam] = useState<ExamTrack>('JEE Main');
  const [year, setYear] = useState<string>('2026');

  return (
    <View>
      <View style={styles.card}>
        <View style={styles.toggle}>
          {EXAM_TRACKS.map((track) => (
            <TouchableOpacity
              key={track}
              style={[styles.toggleItem, exam === track && styles.toggleActive]}
              onPress={() => setExam(track)}
            >
              <Text
                style={[
                  styles.toggleText,
                  exam === track && styles.toggleTextActive,
                ]}
              >
                {track}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.stat}>2004</Text>
        <Text style={styles.statSub}>selections in {year}</Text>
        <Text style={styles.statHint}>All ranks under AIR 25,000</Text>

        <View style={styles.years}>
          {selectionYears.map((value) => (
            <TouchableOpacity
              key={value}
              style={[styles.year, year === value && styles.yearActive]}
              onPress={() => setYear(value)}
              activeOpacity={0.85}
            >
              <Text
                style={[styles.yearText, year === value && styles.yearTextActive]}
                numberOfLines={1}
                allowFontScaling={false}
              >
                {value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={toppers}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        style={styles.topperList}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => <TopperChip item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth:1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    padding: spacing.lg,
    backgroundColor: colors.white,
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.toggleTrack,
    borderRadius: radius.pill,
    padding: spacing.xs,
  },
  toggleItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
  toggleActive: {
    backgroundColor: colors.primaryLight,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.toggleText,
  },
  toggleTextActive: {
    color: colors.primary,
  },
  stat: {
    fontSize: 52,
    fontWeight: '800',
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  statSub: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  statHint: {
    fontSize: 13,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 6,
  },
  years: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  year: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.yearBorder,
    backgroundColor: colors.white,
  },
  yearActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  yearText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.mutedSoft,
    textAlign: 'center',
  },
  yearTextActive: {
    color: colors.primary,
  },
  topperList: {
    marginTop: 14,
  },
  separator: {
    width: spacing.sm,
  },
  topper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    padding: spacing.md,
    backgroundColor: colors.topperBg,
    alignSelf: 'flex-start',
  },
  topperAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  topperCopy: {
    marginRight: 2,
  },
  topperName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  topperExam: {
    fontSize: 13,
    color: colors.muted,
  },
  air: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 2,
  },
  airText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
});
