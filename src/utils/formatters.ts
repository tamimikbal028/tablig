const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function toEnglishDigits(value: string | number): string {
  return String(value).replace(/[০-৯]/g, (digit) => {
    const index = BENGALI_DIGITS.indexOf(digit as (typeof BENGALI_DIGITS)[number]);
    return index >= 0 ? String(index) : digit;
  });
}

export function formatNumber(value: number): string {
  return toBengaliDigits(String(value));
}

export function formatBadgeNumber(value: number): string {
  return toBengaliDigits(String(value).padStart(2, '0'));
}
