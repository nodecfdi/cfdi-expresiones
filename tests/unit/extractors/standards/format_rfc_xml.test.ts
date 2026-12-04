import { describe, expect, test } from 'vitest';
import { formatRfcXml } from '../../../../src/extractors/standards/format_rfc_xml.js';

describe('formatRfcXml', () => {
  test.each([
    ['AAA010101AAA', 'AAA010101AAA'],
    ['AAAA010101AAA', 'AAAA010101AAA'],
    ['ÑAAA010101AAA', 'ÑAAA010101AAA'],
    ['&AAA010101AAA', '&amp;AAA010101AAA'],
  ])('format rfc input: %s - expected: %s', (input: string, expected: string) => {
    expect(formatRfcXml(input)).toBe(expected);
  });
});
