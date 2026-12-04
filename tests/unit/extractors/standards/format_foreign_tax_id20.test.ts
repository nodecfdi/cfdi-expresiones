import { describe, expect, test } from 'vitest';
import { formatForeignTaxId20 } from '../../../../src/extractors/standards/format_foreign_tax_id20.js';

describe('formatForeignTaxId20', () => {
  test.each([
    ['X', '0000000000000000000X'],
    ['12345678901234567890', '12345678901234567890'],
    ['12345678901234567890_1234', '12345678901234567890'],
    ['ÑÑÑ', '00000000000000000ÑÑÑ'],
    ['ÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑ', 'ÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑÑ'],
    ['A&Z', '0000000000000A&amp;Z'],
  ])('format foreign tax id input: %s - expected %s', (input: string, expected: string) => {
    expect(formatForeignTaxId20(input)).toBe(expected);
  });
});
