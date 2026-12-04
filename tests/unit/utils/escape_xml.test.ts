import { describe, expect, test } from 'vitest';
import { escapeXml } from '../../../src/utils/escape_xml.js';

describe('escapeXml', () => {
  test('escapes special xml characters', () => {
    expect(escapeXml('today & tomorrow is a good day')).toBe('today &amp; tomorrow is a good day');
  });

  test('behaves like php htmlentities with ENT_XML1, quotes are not escaped', () => {
    expect(escapeXml('<tag attr="val" single=\'x\'>Ñ</tag>')).toBe(
      '&lt;tag attr="val" single=\'x\'&gt;Ñ&lt;/tag&gt;',
    );
  });
});
