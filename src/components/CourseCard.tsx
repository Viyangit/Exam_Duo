import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  type LayoutChangeEvent,
} from 'react-native';
import { assets } from '../constants';
import { colors, radius, spacing } from '../theme';
import type { Course } from '../types';
import { Text } from '../ui/Text';

/** Light grey used for MRP + strike (matches Figma crossed-out price). */
const MRP_COLOR = '#9A9A9A';

type Props = {
  course: Course;
  onEnroll: () => void;
};

export default function CourseCard({ course, onEnroll }: Props) {
  const [mrpHeight, setMrpHeight] = useState(0);

  const onMrpLayout = (e: LayoutChangeEvent) => {
    setMrpHeight(e.nativeEvent.layout.height);
  };

  return (
    <View style={styles.card}>
      <Image source={course.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1} allowFontScaling={false}>
          {course.title}
        </Text>
        <View style={styles.row}>
          <Image
            source={assets.calendar}
            style={[styles.calendarIcon, { tintColor: colors.muted }]}
          />
          <Text style={styles.dates} numberOfLines={1} allowFontScaling={false}>
            {course.dates}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.priceGroup}>
            <Text style={styles.price} allowFontScaling={false}>
              {course.price}
            </Text>
            <View style={styles.mrpWrap} onLayout={onMrpLayout}>
              <Text style={styles.mrp} allowFontScaling={false}>
                {course.mrp}
              </Text>
              {mrpHeight > 0 ? (
                <View
                  style={[
                    styles.mrpStrike,
                    { top: mrpHeight / 2 },
                  ]}
                />
              ) : null}
            </View>
            <View style={styles.off}>
              <Text style={styles.offText} allowFontScaling={false}>
                {course.off}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.button} onPress={onEnroll}>
            <Text style={styles.buttonText} allowFontScaling={false}>
              Enroll
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.white,
  },
  image: {
    width: 78,
    height: 78,
    borderRadius: radius.pill,
  },
  body: {
    flex: 1,
    marginLeft: spacing.md,
    minWidth: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  calendarIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
    includeFontPadding: false,
  },
  dates: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.muted,
    flexShrink: 1,
    includeFontPadding: false,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    gap: 8,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    flexGrow: 1,
    flexWrap: 'nowrap',
    gap: 6,
    minWidth: 0,
  },
  price: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
    color: colors.text,
    includeFontPadding: false,
    textAlignVertical: 'center',
    flexShrink: 0,
  },
  mrpWrap: {
    justifyContent: 'center',
    flexShrink: 0,
  },
  mrp: {
    fontSize: 10,
    lineHeight: 14,
    color: MRP_COLOR,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  mrpStrike: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    marginTop: -0.5,
    backgroundColor: MRP_COLOR,
  },
  off: {
    backgroundColor: colors.offBg,
    borderRadius: radius.sm,
    paddingHorizontal: 5,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  offText: {
    color: colors.offText,
    fontSize: 11,
    lineHeight: 12,
    fontWeight: '600',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  button: {
    flexShrink: 0,
    backgroundColor: colors.enroll,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: 3,
    borderBottomColor: colors.enrollShadow,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 14,
    includeFontPadding: false,
  },
});
