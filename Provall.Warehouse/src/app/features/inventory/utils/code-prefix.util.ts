const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

function onlyAlpha(word: string): string {
  return word.replace(/[^a-zA-Z]/g, '');
}

function padToThreeLetters(letters: string): string {
  const upper = letters.toUpperCase();
  if (upper.length >= 3) {
    return upper.slice(0, 3);
  }

  return (upper + upper + upper).slice(0, 3);
}

function thirdCharForSecondWord(secondWord: string): string {
  if (!secondWord) {
    return 'X';
  }

  if (secondWord.length > 2) {
    const third = secondWord[2].toUpperCase();
    if (!VOWELS.has(third)) {
      return third;
    }

    if (secondWord.length > 3) {
      return secondWord[3].toUpperCase();
    }

    return secondWord[secondWord.length - 1].toUpperCase();
  }

  if (secondWord.length === 2) {
    return secondWord[1].toUpperCase();
  }

  return secondWord[0].toUpperCase();
}

/**
 * Normalizes user input to up to 3 uppercase letters.
 */
export function normalizeCodePrefixInput(value: string): string {
  return onlyAlpha(value).toUpperCase().slice(0, 3);
}

export function isValidCodePrefixFormat(prefix: string): boolean {
  return /^[A-Z]{3}$/.test(prefix);
}

export function isCodePrefixTaken(prefix: string, existingPrefixes: string[]): boolean {
  const upper = prefix.toUpperCase();
  return existingPrefixes.some((existing) => existing.toUpperCase() === upper);
}

/**
 * Builds a 3-letter uppercase prefix from an English product type name.
 */
export function generateCodePrefixBase(typeNameEn: string): string {
  const words = typeNameEn
    .trim()
    .split(/\s+/)
    .map(onlyAlpha)
    .filter((word) => word.length > 0);

  if (words.length === 0) {
    return 'TYP';
  }

  if (words.length === 1) {
    return padToThreeLetters(words[0]);
  }

  if (words.length >= 3) {
    return words
      .slice(0, 3)
      .map((word) => word[0] ?? 'X')
      .join('')
      .toUpperCase();
  }

  const first = words[0];
  const second = words[1];
  const prefix = `${first[0] ?? 'X'}${second[0] ?? 'X'}${thirdCharForSecondWord(second)}`;

  return padToThreeLetters(prefix);
}

function pushCandidate(candidates: string[], seen: Set<string>, value: string): void {
  const normalized = padToThreeLetters(value.replace(/[^a-zA-Z]/g, ''));

  if (normalized.length !== 3 || seen.has(normalized)) {
    return;
  }

  seen.add(normalized);
  candidates.push(normalized);
}

/**
 * Builds prefix candidates from letters in the source name, in priority order.
 */
export function generatePrefixCandidates(typeNameEn: string): string[] {
  const trimmed = typeNameEn.trim();
  const candidates: string[] = [];
  const seen = new Set<string>();

  if (!trimmed) {
    pushCandidate(candidates, seen, 'TYP');
    return candidates;
  }

  if (/\s/.test(trimmed)) {
    pushCandidate(candidates, seen, generateCodePrefixBase(trimmed));
    return candidates;
  }

  const cleaned = onlyAlpha(trimmed).toUpperCase();

  if (!cleaned) {
    pushCandidate(candidates, seen, 'TYP');
    return candidates;
  }

  if (cleaned.length >= 3) {
    pushCandidate(candidates, seen, cleaned.slice(0, 3));
  }

  if (cleaned.length >= 3) {
    for (let index = 2; index < cleaned.length; index += 1) {
      pushCandidate(candidates, seen, `${cleaned[0]}${cleaned[1]}${cleaned[index]}`);
    }
  }

  if (cleaned.length >= 3) {
    for (let index = 1; index < cleaned.length; index += 1) {
      for (let next = index + 1; next < cleaned.length; next += 1) {
        pushCandidate(candidates, seen, `${cleaned[0]}${cleaned[index]}${cleaned[next]}`);
      }
    }
  }

  for (let first = 0; first < cleaned.length; first += 1) {
    for (let second = first + 1; second < cleaned.length; second += 1) {
      for (let third = second + 1; third < cleaned.length; third += 1) {
        pushCandidate(candidates, seen, `${cleaned[first]}${cleaned[second]}${cleaned[third]}`);
      }
    }
  }

  pushCandidate(candidates, seen, generateCodePrefixBase(trimmed));

  return candidates;
}

/**
 * Suggests nearby 3-letter variants by varying characters while keeping the leading letter.
 * Example: VIT -> VTM, VTN, VMN, ...
 */
export function generateCollisionAlternatives(base: string): string[] {
  const normalized = normalizeCodePrefixInput(base);

  if (normalized.length !== 3) {
    return [];
  }

  const [first, second, third] = normalized.split('');
  const results: string[] = [];
  const seen = new Set<string>([normalized]);

  const push = (candidate: string) => {
    if (isValidCodePrefixFormat(candidate) && !seen.has(candidate)) {
      seen.add(candidate);
      results.push(candidate);
    }
  };

  for (let index = 65; index <= 90; index += 1) {
    for (let next = 65; next <= 90; next += 1) {
      push(`${first}${String.fromCharCode(index)}${String.fromCharCode(next)}`);
    }
  }

  for (let index = 65; index <= 90; index += 1) {
    push(`${first}${second}${String.fromCharCode(index)}`);
  }

  for (let index = 65; index <= 90; index += 1) {
    push(`${first}${String.fromCharCode(index)}${third}`);
  }

  return results;
}

/**
 * Builds alternatives using letters from the source type name (e.g. Vitamin -> VTM).
 */
export function generateWordLetterAlternatives(base: string, typeNameEn: string): string[] {
  const normalized = normalizeCodePrefixInput(base);

  if (normalized.length !== 3) {
    return [];
  }

  const [baseFirst, baseSecond, baseThird] = normalized.split('');
  const letters = [...new Set(onlyAlpha(typeNameEn).toUpperCase().split(''))].filter((letter) =>
    /[A-Z]/.test(letter)
  );
  const results: string[] = [];
  const seen = new Set<string>([normalized]);

  const push = (candidate: string) => {
    if (isValidCodePrefixFormat(candidate) && !seen.has(candidate)) {
      seen.add(candidate);
      results.push(candidate);
    }
  };

  for (const second of letters) {
    for (const third of letters) {
      if (second === baseSecond && third === baseThird) {
        continue;
      }

      push(`${baseFirst}${second}${third}`);
    }
  }

  return results;
}

/**
 * Picks the first unused 3-letter variant from prioritized candidates, then falls back to A–Z variation.
 */
export function resolveCodePrefixCollision(base: string, existingPrefixes: string[]): string {
  const taken = new Set(existingPrefixes.map((prefix) => prefix.toUpperCase()));
  const normalized = normalizeCodePrefixInput(base);

  if (!taken.has(normalized)) {
    return normalized;
  }

  const chars = normalized.split('');

  for (let position = 2; position >= 0; position -= 1) {
    const original = chars[position];

    for (let code = 65; code <= 90; code += 1) {
      chars[position] = String.fromCharCode(code);
      const candidate = chars.join('');

      if (!taken.has(candidate)) {
        return candidate;
      }
    }

    chars[position] = original;
  }

  return normalized;
}

/**
 * Suggests the first available 3-letter prefix for a type name.
 */
export function suggestCodePrefix(typeNameEn: string, existingPrefixes: string[]): string {
  const taken = new Set(existingPrefixes.map((prefix) => prefix.toUpperCase()));
  const base = generateCodePrefixBase(typeNameEn);

  const candidates = [
    base,
    ...generateWordLetterAlternatives(base, typeNameEn),
    ...generateCollisionAlternatives(base),
    ...generatePrefixCandidates(typeNameEn)
  ];

  for (const candidate of candidates) {
    const normalized = normalizeCodePrefixInput(candidate);

    if (isValidCodePrefixFormat(normalized) && !taken.has(normalized)) {
      return normalized;
    }
  }

  return resolveCodePrefixCollision(base, existingPrefixes);
}

/** @deprecated Use suggestCodePrefix */
export function generateCodePrefix(typeNameEn: string, existingPrefixes: string[]): string {
  return suggestCodePrefix(typeNameEn, existingPrefixes);
}

export type CodePrefixAvailability = 'empty' | 'invalid' | 'taken' | 'available';

export function getCodePrefixAvailability(
  prefix: string,
  existingPrefixes: string[]
): CodePrefixAvailability {
  const normalized = normalizeCodePrefixInput(prefix);

  if (!normalized) {
    return 'empty';
  }

  if (!isValidCodePrefixFormat(normalized)) {
    return 'invalid';
  }

  if (isCodePrefixTaken(normalized, existingPrefixes)) {
    return 'taken';
  }

  return 'available';
}
