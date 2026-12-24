import type { Branch } from '../../../types/course';

export const BRANCHES: Branch[] = [
  {
    id: 'basics',
    title: 'Temeller ve Sınıflandırma',
    subtitleEn: 'Basics & Classification',
    accentColor: '#475569',
    lectureRange: 'Ders 1',
  },
  {
    id: 'first-order',
    title: '1. Mertebe, 1. Derece',
    subtitleEn: 'First-Order, First-Degree',
    accentColor: '#0F766E',
    lectureRange: 'Ders 2–4',
  },
  {
    id: 'higher-degree',
    title: '1. Mertebe, Yüksek Dereceler',
    subtitleEn: 'First-Order, Higher-Degree',
    accentColor: '#9A3412',
    lectureRange: 'Ders 5–6',
  },
  {
    id: 'higher-order',
    title: '2. ve Yüksek Mertebeler',
    subtitleEn: 'Higher-Order Linear DEs',
    accentColor: '#6D28D9',
    lectureRange: 'Ders 7–12',
  },
  {
    id: 'systems-laplace',
    title: 'Sistemler ve Laplace',
    subtitleEn: 'Systems & Laplace Transform',
    accentColor: '#0E7490',
    lectureRange: 'Ders 13–14',
  },
];
