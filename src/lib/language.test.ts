import { describe, expect, it } from 'vitest';
import { isEnglishDetection } from './language';

describe('isEnglishDetection', () => {
  it('accepts a reliable English result', () => {
    expect(isEnglishDetection({ isReliable: true, languages: [{ language: 'en', percentage: 40 }] })).toBe(true);
  });

  it('accepts an unreliable English result at 80 percent or more', () => {
    expect(isEnglishDetection({ isReliable: false, languages: [{ language: 'en', percentage: 80 }] })).toBe(true);
    expect(isEnglishDetection({ isReliable: false, languages: [{ language: 'en', percentage: 100 }] })).toBe(true);
  });

  it('rejects Chinese, German, an empty list, and English that is not the first language', () => {
    expect(isEnglishDetection({ isReliable: true, languages: [{ language: 'zh', percentage: 99 }] })).toBe(false);
    expect(isEnglishDetection({ isReliable: true, languages: [{ language: 'de', percentage: 99 }] })).toBe(false);
    expect(isEnglishDetection({ isReliable: true, languages: [] })).toBe(false);
    expect(
      isEnglishDetection({
        isReliable: true,
        languages: [
          { language: 'zh', percentage: 60 },
          { language: 'en', percentage: 40 },
        ],
      }),
    ).toBe(false);
    expect(isEnglishDetection({ isReliable: false, languages: [{ language: 'en', percentage: 79 }] })).toBe(false);
  });
});
