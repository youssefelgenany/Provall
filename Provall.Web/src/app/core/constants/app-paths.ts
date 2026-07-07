export const MHMSYS_BASE = '/mhmsys';

/** @deprecated Use MHMSYS_BASE */
export const SYSTEM_BASE = MHMSYS_BASE;

export function mhmsysPath(path = ''): string {
  if (!path) {
    return MHMSYS_BASE;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${MHMSYS_BASE}${normalized}`;
}

/** @deprecated Use mhmsysPath */
export const systemPath = mhmsysPath;
