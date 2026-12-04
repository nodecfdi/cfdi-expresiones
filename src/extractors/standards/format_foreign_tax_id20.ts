import { escapeXml } from '../../utils/escape_xml.js';

/**
 * Escape, truncate and left pad with zeros to 20 characters.
 * Length is measured in code points (like PHP `mb_substr` / `mb_strlen`), not UTF-16 units.
 */
export const formatForeignTaxId20 = (foreignTaxId: string): string => {
  // eslint-disable-next-line @typescript-eslint/no-misused-spread
  const characters = [...escapeXml(foreignTaxId)].slice(0, 20);

  return '0'.repeat(20 - characters.length) + characters.join('');
};
