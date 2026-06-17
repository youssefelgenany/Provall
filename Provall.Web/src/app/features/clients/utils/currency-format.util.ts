export function formatCurrency(amount: number, language: 'en' | 'ar' = 'en'): string {
  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  const formatted = amount.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return `${formatted} EGP`;
}
