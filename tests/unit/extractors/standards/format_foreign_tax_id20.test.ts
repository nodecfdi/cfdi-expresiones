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
    ['A"Z', '00000000000000000A"Z'],
    ["A'Z", "00000000000000000A'Z"],
    ['1234567890123456789&', '1234567890123456789&'],
    ['😀😀😀', '00000000000000000😀😀😀'],
    ['😀1234567890123456789012', '😀1234567890123456789'],
    ['', '00000000000000000000'],
  ])('format foreign tax id input: %s - expected %s', (input: string, expected: string) => {
    expect(formatForeignTaxId20(input)).toBe(expected);
  });
});
