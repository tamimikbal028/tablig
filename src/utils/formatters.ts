const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatNumber(value: number): string {
  return toBengaliDigits(String(value));
}

export function formatBadgeNumber(value: number): string {
  return toBengaliDigits(String(value).padStart(2, '0'));
}
