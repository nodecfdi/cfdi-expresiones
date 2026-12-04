import { escapeXml } from '../../utils/escape_xml.js';

export const formatRfcXml = (rfc: string): string => escapeXml(rfc);
