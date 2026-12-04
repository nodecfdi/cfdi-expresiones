import { escapeXml } from '../../utils/escape_xml.js';

export const formatForeignTaxId20 = (foreignTaxId: string): string =>
  escapeXml(foreignTaxId).slice(0, 20).padStart(20, '0');
