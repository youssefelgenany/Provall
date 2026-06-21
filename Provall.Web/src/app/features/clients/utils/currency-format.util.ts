import { AppLanguage, formatLocalizedNumber } from '../../../shared/utils/arabic-numeric.util';

function formatAmountValue(amount: number, language: AppLanguage): string {
  const roundedCents = Math.round(amount * 100);
  const hasFraction = roundedCents % 100 !== 0;

  return formatLocalizedNumber(amount, language, {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2
  });
}

export function formatCurrency(amount: number, language: AppLanguage = 'en'): string {
  const suffix = language === 'ar' ? ' ج.م' : ' EGP';
  return `${formatAmountValue(amount, language)}${suffix}`;
}
