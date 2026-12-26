import type { DocumentLang, MonthlyCalendarCustomContent, WeekStartDay } from '@/types';
import { getLocalizedMonths } from '@/lib/i18n/intl-helpers';

/** The month to print: the one picked by the user, or the current one. */
export function resolveMonth(content: MonthlyCalendarCustomContent, now: Date = new Date()) {
  return { month: content.month ?? now.getMonth(), year: content.fullYear ?? now.getFullYear() };
}

/** Weeks of a month as rows of 7 day numbers, 0 for the cells outside the month. */
export function monthGrid(year: number, month: number, weekStart: WeekStartDay = 'monday'): number[][] {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  const offset = weekStart === 'sunday' ? first : (first + 6) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const weeks = Math.ceil((offset + days) / 7);
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const n = w * 7 + d - offset + 1;
      return n >= 1 && n <= days ? n : 0;
    })
  );
}

/** Month names as titles ("Décembre"), in the document's language. */
export const monthTitles = (lang: DocumentLang): string[] =>
  getLocalizedMonths(lang).map((m) => m.charAt(0).toUpperCase() + m.slice(1));
