import type { CourseData, Locale } from '../types/course';
import { enCourseData } from './locales/en';

export { enCourseData };

export const VALID_TOPIC_IDS = new Set(enCourseData.topics.map((t) => t.id));

const courseDataCache = new Map<Locale, CourseData>([['en', enCourseData]]);

export async function loadCourseData(locale: Locale): Promise<CourseData> {
  const cached = courseDataCache.get(locale);
  if (cached) return cached;

  let loaded: CourseData;
  if (locale === 'tr') {
    const mod = await import('./locales/tr');
    loaded = mod.trCourseData;
  } else if (locale === 'ru') {
    const mod = await import('./locales/ru');
    loaded = mod.ruCourseData;
  } else {
    loaded = enCourseData;
  }

  courseDataCache.set(locale, loaded);
  return loaded;
}
