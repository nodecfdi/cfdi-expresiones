import { describe, expect, test } from 'vitest';
import { escapeXml } from '../../../src/utils/escape_xml.js';

describe('escapeXml', () => {
  test('escapes special xml characters', () => {
    expect(escapeXml('today & tomorrow is a good day')).toBe('today &amp; tomorrow is a good day');
    expect(escapeXml('<tag attr="val" single=\'x\'>Ñ</tag>')).toBe(
      '&lt;tag attr=&quot;val&quot; single=&apos;x&apos;&gt;Ñ&lt;/tag&gt;',
    );
  });
});
