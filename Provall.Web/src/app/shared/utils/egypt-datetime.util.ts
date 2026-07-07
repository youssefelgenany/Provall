export const EGYPT_TIME_ZONE = 'Africa/Cairo';

/** API stores UTC instants; older responses may omit the Z suffix. */
export function parseApiDateTime(value: string): Date {
  const trimmed = value.trim();
  if (!trimmed) {
    return new Date(NaN);
  }

  if (/[zZ]$|[+-]\d{2}:\d{2}$/.test(trimmed)) {
    return new Date(trimmed);
  }

  return new Date(`${trimmed}Z`);
}

export function formatEgyptDate(
  value: string,
  language: 'en' | 'ar',
  options?: Intl.DateTimeFormatOptions
): string {
  const date = parseApiDateTime(value);
  const locale = language === 'ar' ? 'ar-EG' : 'en-US';

  return date.toLocaleDateString(locale, {
    timeZone: EGYPT_TIME_ZONE,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options
  });
}

export function formatEgyptDateTime(value: string, language: 'en' | 'ar'): string {
  const date = parseApiDateTime(value);
  const locale = language === 'ar' ? 'ar-EG' : 'en-US';

  return date.toLocaleString(locale, {
    timeZone: EGYPT_TIME_ZONE,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

export function getEgyptDateIso(value: string): string {
  const date = parseApiDateTime(value);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: EGYPT_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  const year = parts.find((part) => part.type === 'year')?.value ?? '0000';
  const month = parts.find((part) => part.type === 'month')?.value ?? '01';
  const day = parts.find((part) => part.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}
