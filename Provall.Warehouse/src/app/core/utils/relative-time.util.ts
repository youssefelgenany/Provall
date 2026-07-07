import { formatLocalizedDate } from '../i18n/arabic-numeric.util';
import { TranslationService } from '../i18n/translation.service';

export function formatRelativeTime(
  value: string,
  i18n: TranslationService
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const language = i18n.language();
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);

  if (minutes < 1) {
    return i18n.t('dashboard.time.justNow');
  }

  if (minutes < 60) {
    return i18n.t('dashboard.time.minutesAgo', { minutes });
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return i18n.t('dashboard.time.hoursAgo', { hours });
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return i18n.t('dashboard.time.daysAgo', { days });
  }

  return formatLocalizedDate(date, language);
}
