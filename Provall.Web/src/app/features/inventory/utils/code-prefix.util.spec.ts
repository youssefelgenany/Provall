import {
  generateCodePrefixBase,
  generatePrefixCandidates,
  getCodePrefixAvailability,
  isCodePrefixTaken,
  isValidCodePrefixFormat,
  normalizeCodePrefixInput,
  resolveCodePrefixCollision,
  suggestCodePrefix
} from './code-prefix.util';

describe('generateCodePrefixBase', () => {
  it('uses the first three letters for single-word types', () => {
    expect(generateCodePrefixBase('Antibiotic')).toBe('ANT');
    expect(generateCodePrefixBase('Vaccine')).toBe('VAC');
    expect(generateCodePrefixBase('Vitamin')).toBe('VIT');
    expect(generateCodePrefixBase('Feed')).toBe('FEE');
    expect(generateCodePrefixBase('Supplement')).toBe('SUP');
    expect(generateCodePrefixBase('Disinfectant')).toBe('DIS');
    expect(generateCodePrefixBase('Analgesic')).toBe('ANA');
  });

  it('uses word initials intelligently for multi-word types', () => {
    expect(generateCodePrefixBase('Pet Food')).toBe('PFD');
    expect(generateCodePrefixBase('Pet Feed')).toBe('PFD');
    expect(generateCodePrefixBase('Vitamin Supplement')).toBe('VSP');
    expect(generateCodePrefixBase('Feed Additive')).toBe('FAD');
  });

  it('ignores special characters', () => {
    expect(generateCodePrefixBase('Anti-Parasitic')).toBe('ANT');
  });
});

describe('normalizeCodePrefixInput', () => {
  it('uppercases and strips non-letters', () => {
    expect(normalizeCodePrefixInput('vit')).toBe('VIT');
    expect(normalizeCodePrefixInput('v1t!')).toBe('VT');
    expect(normalizeCodePrefixInput('ABCD')).toBe('ABC');
  });
});

describe('getCodePrefixAvailability', () => {
  it('reports availability states', () => {
    expect(getCodePrefixAvailability('', ['VIT'])).toBe('empty');
    expect(getCodePrefixAvailability('VI', ['VIT'])).toBe('invalid');
    expect(getCodePrefixAvailability('VIT', ['VIT'])).toBe('taken');
    expect(getCodePrefixAvailability('VTM', ['VIT'])).toBe('available');
  });
});

describe('generatePrefixCandidates', () => {
  it('prioritizes VIT then word-letter combinations for VITAL', () => {
    const candidates = generatePrefixCandidates('VITAL');
    expect(candidates[0]).toBe('VIT');
    expect(candidates).toContain('VIA');
    expect(candidates).toContain('VIL');
    expect(candidates).toContain('VAL');
    expect(candidates).toContain('VTL');
    expect(candidates.indexOf('VIA')).toBeLessThan(candidates.indexOf('VAL'));
  });
});

describe('resolveCodePrefixCollision', () => {
  it('returns the next unused 3-letter variant', () => {
    expect(resolveCodePrefixCollision('ANT', ['ANT'])).toBe('ANA');
    expect(resolveCodePrefixCollision('ANT', ['ANT', 'ANA'])).toBe('ANB');
  });
});

describe('suggestCodePrefix', () => {
  it('returns a unique 3-letter prefix', () => {
    expect(suggestCodePrefix('Antibiotic', ['ANT'])).not.toBe('ANT');
    expect(suggestCodePrefix('Antibiotic', ['ANT']).length).toBe(3);
  });

  it('suggests an alternative when Vitamin base prefix is taken', () => {
    const suggested = suggestCodePrefix('Vitamin', ['VIT']);
    expect(suggested).not.toBe('VIT');
    expect(isValidCodePrefixFormat(suggested)).toBe(true);
    expect(isCodePrefixTaken(suggested, ['VIT'])).toBe(false);
  });

  it('keeps FEE for Feed when available', () => {
    expect(suggestCodePrefix('Feed', [])).toBe('FEE');
  });
});
