import type { Language } from '../types/content';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatNumber(value: number, lang: Language): string {
  const formatted = String(value);
  return lang === 'bn' ? toBengaliDigits(formatted) : formatted;
}

export function formatBadgeNumber(value: number, lang: Language): string {
  const padded = String(value).padStart(2, '0');
  return lang === 'bn' ? toBengaliDigits(padded) : padded;
}
