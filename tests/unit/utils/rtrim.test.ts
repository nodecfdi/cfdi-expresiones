import { describe, expect, test } from 'vitest';
import { escapeXml } from '../../../src/utils/escape_xml.js';
import { rtrim } from '../../../src/utils/rtrim.js';

describe('rtrim', () => {
  test('rtrim default charList', () => {
    const expected = '    Kevin van Zonneveld';
    const result = rtrim('    Kevin van Zonneveld    ');
    expect(result).toBe(expected);
  });

  test('rtrim with custom char', () => {
    const expected = '  0000000000.';
    const result = rtrim('  0000000000.000000', '0');
    expect(result).toBe(expected);
  });

  test('escapeXml with special xml characters', () => {
    expect(escapeXml('today & tomorrow is a good day')).toBe('today &amp; tomorrow is a good day');
    expect(escapeXml('<tag attr="val" single=\'x\'>Ñ</tag>')).toBe(
      '&lt;tag attr=&quot;val&quot; single=&apos;x&apos;&gt;Ñ&lt;/tag&gt;',
    );
  });
});
