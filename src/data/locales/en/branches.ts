import type { Branch } from '../../../types/course';

export const BRANCHES: Branch[] = [
  {
    id: 'basics',
    title: 'Basics & Classification',
    subtitleEn: 'Basics & Classification',
    accentColor: '#475569',
    lectureRange: 'Lecture 1',
  },
  {
    id: 'first-order',
    title: 'First-Order, First-Degree',
    subtitleEn: 'First-Order, First-Degree',
    accentColor: '#0F766E',
    lectureRange: 'Lectures 2–4',
  },
  {
    id: 'higher-degree',
    title: 'First-Order, Higher-Degree',
    subtitleEn: 'First-Order, Higher-Degree',
    accentColor: '#9A3412',
    lectureRange: 'Lectures 5–6',
  },
  {
    id: 'higher-order',
    title: 'Higher-Order Linear DEs',
    subtitleEn: 'Higher-Order Linear DEs',
    accentColor: '#6D28D9',
    lectureRange: 'Lectures 7–12',
  },
  {
    id: 'systems-laplace',
    title: 'Systems & Laplace Transform',
    subtitleEn: 'Systems & Laplace Transform',
    accentColor: '#0E7490',
    lectureRange: 'Lectures 13–14',
  },
];
