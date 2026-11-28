import React, { useState } from 'react';
import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { assets } from '../constants';
import { banners } from '../data/courses';
import { colors, radius, spacing } from '../theme';
import { Text } from '../ui/Text';

type Props = {
  onEnroll: () => void;
};

const CARD_GAP = 12;
const SIDE_INSET = 32;

function splitPrice(price: string) {
  const match = price.match(/^(Starting at)\s+(.+)$/i);
  if (!match) {
    return { label: '', value: price };
  }
  return { label: match[1], value: match[2] };
}

export default function BannerCarousel({ onEnroll }: Props) {
  const { width } = useWindowDimensions();
  const cardWidth = width - SIDE_INSET;
  const [index, setIndex] = useState(0);

  return (
    <View>
      <FlatList
        data={banners}
        horizontal
        snapToInterval={cardWidth + CARD_GAP}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(event) => {
          const offset = event.nativeEvent.contentOffset.x;
          setIndex(Math.round(offset / (cardWidth + CARD_GAP)));
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => {
          const { label, value } = splitPrice(item.price);

          return (
            <LinearGradient
              colors={[...colors.bannerGradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.card, { width: cardWidth }]}
            >
              <View style={styles.content}>
                <Text
                  style={styles.tag}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                >
                  {item.tag}
                </Text>

                <Text
                  style={styles.title}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.8}
                >
                  {item.title}
                </Text>

                <Text style={styles.price} numberOfLines={1}>
                  {label ? (
                    <>
                      <Text style={styles.priceLabel}>{label} </Text>
                      <Text style={styles.priceValue}>{value}</Text>
                    </>
                  ) : (
                    item.price
                  )}
                </Text>

                <Text style={styles.date} numberOfLines={1}>
                  {item.date}
                </Text>

                <View style={styles.spacer} />

                <TouchableOpacity style={styles.button} onPress={onEnroll}>
                  <Text style={styles.buttonText}>Enroll</Text>
                </TouchableOpacity>
              </View>

              <Image
                source={assets.bannerStudent}
                style={styles.image}
                resizeMode="contain"
              />
            </LinearGradient>
          );
        }}
      />

      <View style={styles.dots}>
        {banners.map((banner, i) => (
          <View
            key={banner.id}
            style={[styles.dot, i === index && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  separator: {
    width: CARD_GAP,
  },
  card: {
    height: 238,
    borderRadius: 12,
    paddingTop: 19,
    paddingBottom: 18,
    paddingLeft: 18,
    paddingRight: 12,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    maxWidth: '68%',
    zIndex: 1,
  },
  tag: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  title: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 10,
  },
  spacer: {
    flex: 1,
    minHeight: 12,
  },
  price: {
    color: colors.white,
    marginTop: 32,
    marginBottom: 2,
  },
  priceLabel: {
    color: colors.white,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '700',
    includeFontPadding: false,
  },
  priceValue: {
    color: colors.white,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '700',
    includeFontPadding: false,
  },
  date: {
    color: colors.white,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '300',
    includeFontPadding: false,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 7,
  },
  buttonText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  image: {
    position: 'absolute',
    right: -4,
    bottom: 0,
    width: 148,
    height: 168,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.dot,
    marginHorizontal: 3,
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.primary,
  },
});
