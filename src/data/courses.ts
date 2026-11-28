import { assets } from '../constants';
import type { Banner, Course, Topper } from '../types';

export const filters = ['All', 'JEE Main', 'JEE Advanced', 'NEET', 'CUET'] as const;

export const banners: Banner[] = [
  {
    id: 'b1',
    tag: 'TEST SERIES · Target JEE Main 2027',
    title: 'UTS-I Ultimate Test Series',
    price: 'Starting at ₹999',
    date: 'Starts Nov 1st 2026',
  },
  {
    id: 'b2',
    tag: 'TEST SERIES · Target JEE Main 2027',
    title: 'UTS-II Ultimate Test Series',
    price: 'Starting at ₹999',
    date: 'Starts Nov 1st 2026',
  },
  {
    id: 'b3',
    tag: 'TEST SERIES · Target JEE Advanced 2027',
    title: 'UTS-A Ultimate Test Series',
    price: 'Starting at ₹1,499',
    date: 'Starts Nov 1st 2026',
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'CHAMP-III 2026-27',
    dates: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    mrp: '₹4,284',
    off: '30% OFF',
    image: assets.courseThumb,
  },
  {
    id: '2',
    title: 'Prakhar Integrated-1 2027-28',
    dates: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    mrp: '₹4,284',
    off: '30% OFF',
    image: assets.courseThumb,
  },
  {
    id: '3',
    title: 'CHAMP-III 2026-27',
    dates: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    mrp: '₹4,284',
    off: '30% OFF',
    image: assets.courseThumb,
  },
];

export const selectionYears = ['2026', '2025', '2024', '2023', '2022', '2021'] as const;

export const toppers: Topper[] = [
  {
    id: 't1',
    name: 'Udyan Goyal',
    exam: 'JEE Advanced 2026',
    rank: 'AIR 66',
    image: assets.topper1,
  },
  {
    id: 't2',
    name: 'Dhruvi Chhabra',
    exam: 'JEE Advanced 2026',
    rank: 'AIR 82',
    image: assets.topper2,
  },
];
