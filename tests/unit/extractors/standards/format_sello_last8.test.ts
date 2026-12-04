import { describe, expect, test } from 'vitest';
import { formatSelloLast8 } from '../../../../src/extractors/standards/format_sello_last8.js';

describe('formatSelloLast8', () => {
  test.each([
    ['12345678', '12345678'],
    ['xxx12345678', '12345678'],
    ['1234', '1234'],
  ])(
    'format sello takes only the last eight chars input: %s - expected: %s',
    (input: string, expected: string) => {
      expect(formatSelloLast8(input)).toBe(expected);
    },
  );
});
