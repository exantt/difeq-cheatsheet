import type { Branch } from '../../../types/course';

export const BRANCHES: Branch[] = [
  {
    id: 'basics',
    title: 'Основы и классификация',
    subtitleEn: 'Basics & Classification',
    accentColor: '#475569',
    lectureRange: 'Лекция 1',
  },
  {
    id: 'first-order',
    title: '1-й порядок, 1-я степень',
    subtitleEn: 'First-Order, First-Degree',
    accentColor: '#0F766E',
    lectureRange: 'Лекции 2–4',
  },
  {
    id: 'higher-degree',
    title: '1-й порядок, высшие степени',
    subtitleEn: 'First-Order, Higher-Degree',
    accentColor: '#9A3412',
    lectureRange: 'Лекции 5–6',
  },
  {
    id: 'higher-order',
    title: '2-й и высшие порядки',
    subtitleEn: 'Higher-Order Linear DEs',
    accentColor: '#6D28D9',
    lectureRange: 'Лекции 7–12',
  },
  {
    id: 'systems-laplace',
    title: 'Системы ДУ и Лаплас',
    subtitleEn: 'Systems & Laplace Transform',
    accentColor: '#0E7490',
    lectureRange: 'Лекции 13–14',
  },
];
