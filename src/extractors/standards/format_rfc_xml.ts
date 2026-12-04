import escapeXml from '../../utils/escape_xml.js';

export default class FormatRfcXml {
  public formatRfc(rfc: string): string {
    return escapeXml(rfc);
  }
}
