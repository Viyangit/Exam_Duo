import React from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { assets } from '../constants';
import { fonts } from '../fonts';
import HomeScreen from '../screens/HomeScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import PracticeScreen from '../screens/PracticeScreen';
import { colors, radius } from '../theme';
import type { RootStackParamList, TabRouteName } from '../types';
import { Text } from '../ui/Text';

export type { RootStackParamList };

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const TAB_ICON_SIZE = 42;

const tabImages: Partial<Record<TabRouteName, ImageSourcePropType>> = {
  Home: assets.home,
  Courses: assets.courses,
  Scores: assets.trophy,
  Community: assets.community,
  Profile: assets.profile,
};

const tabLabels: Record<TabRouteName, string> = {
  Home: 'Home',
  Courses: 'My Courses',
  Scores: 'Scoreboard',
  Community: 'Community',
  Profile: 'Profile',
};

const blockTabPress = {
  tabPress: (e: { preventDefault: () => void }) => e.preventDefault(),
};

type TabIconProps = {
  routeName: string;
  focused: boolean;
  color: string;
};

function TabIcon({ routeName, focused, color }: TabIconProps) {
  if (routeName === 'Home') {
    if (focused) {
      return <Image source={tabImages.Home!} style={styles.homeIconActive} />;
    }
    return (
      <View style={styles.iconWrap}>
        <Ionicons name="home-outline" size={24} color={color} />
      </View>
    );
  }

  const png = tabImages[routeName as TabRouteName];
  if (!png) {
    return null;
  }

  const iconStyle =
    routeName === 'Profile' ? styles.profileIcon : styles.tabIcon;

  return (
    <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
      <Image source={png} style={[iconStyle, { tintColor: color }]} />
    </View>
  );
}

function Tabs() {
  const insets = useSafeAreaInsets();
  // Android 3-button / gesture nav must lift the floating tab bar above system controls.
  const systemBottom = Math.max(
    insets.bottom,
    Platform.OS === 'android' ? 48 : 0,
  );
  const tabBottom = systemBottom + (Platform.OS === 'android' ? 8 : 8);

  return (
    <Tab.Navigator
      safeAreaInsets={{ bottom: 0 }}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarShowLabel: true,
        tabBarLabel: ({ color, focused }) => (
          <Text
            style={[styles.label, { color }, focused && styles.labelActive]}
            numberOfLines={1}
            allowFontScaling={false}
          >
            {tabLabels[route.name as TabRouteName]}
          </Text>
        ),
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: tabBottom,
          height: 68,
          borderRadius: radius.tabBar,
          borderWidth: 1.5,
          borderColor: colors.tabBarBorder,
          backgroundColor: colors.white,
          elevation: 4,
          shadowColor: colors.black,
          shadowOpacity: 0.06,
          shadowRadius: 4,
          shadowOffset: { width: 0, height: 0 },
          paddingBottom: 6,
          paddingTop: 8,
          paddingHorizontal: 4,
          overflow: 'hidden',
        },
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 2,
        },
        tabBarIconStyle: {
          marginTop: 0,
          marginBottom: 0,
        },
        tabBarIcon: ({ focused, color }) => (
          <TabIcon routeName={route.name} focused={focused} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={PlaceholderScreen} listeners={blockTabPress} />
      <Tab.Screen name="Scores" component={PlaceholderScreen} listeners={blockTabPress} />
      <Tab.Screen name="Community" component={PlaceholderScreen} listeners={blockTabPress} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} listeners={blockTabPress} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="Practice"
          component={PracticeScreen}
          options={({ navigation, route }) => ({
            title: route.params.title ?? 'Practice',
            headerBackVisible: false,
            headerTintColor: colors.primary,
            headerTitleStyle: {
              color: colors.text,
              fontFamily: fonts.bold,
              fontWeight: '700',
            },
            headerLeft: () => (
              <Pressable
                onPress={() => navigation.goBack()}
                hitSlop={8}
                style={styles.homeBack}
              >
                <Text style={styles.homeBackText}>&lt; home</Text>
              </Pressable>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  homeBack: {
    paddingVertical: 4,
    paddingRight: 8,
    marginLeft: Platform.OS === 'ios' ? 0 : 4,
  },
  homeBackText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  iconWrap: {
    width: TAB_ICON_SIZE,
    height: TAB_ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
  },
  iconWrapActive: {
    backgroundColor: colors.primaryLight,
  },
  tabIcon: {
    width: TAB_ICON_SIZE,
    height: TAB_ICON_SIZE,
    resizeMode: 'contain',
  },
  profileIcon: {
    width: 29,
    height: 29,
    resizeMode: 'contain',
  },
  homeIconActive: {
    width: TAB_ICON_SIZE,
    height: TAB_ICON_SIZE,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  labelActive: {
    fontWeight: '700',
  },
});
