import type { ImageSourcePropType } from 'react-native';

export type Course = {
  id: string;
  title: string;
  dates: string;
  price: string;
  mrp: string;
  off: string;
  image: ImageSourcePropType;
};

export type Banner = {
  id: string;
  tag: string;
  title: string;
  price: string;
  date: string;
};

export type Topper = {
  id: string;
  name: string;
  exam: string;
  rank: string;
  image: ImageSourcePropType;
};

export type ExamTrack = 'JEE Main' | 'JEE Advanced';

export type RootStackParamList = {
  Tabs: undefined;
  Practice: { url: string; title?: string };
};

export type TabRouteName = 'Home' | 'Courses' | 'Scores' | 'Community' | 'Profile';
