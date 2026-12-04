import type { DomHelper } from '../internal/dom_helper.js';
import { BaseExtractor } from '../internal/base_extractor.js';
import { MatchDetector } from '../internal/match_detector.js';
import { cfdiNodeName } from '../utils/constants.js';
import { formatRfcXml } from './standards/format_rfc_xml.js';
import { formatTotal10x6 } from './standards/format_total10x6.js';

export class Comprobante32 extends BaseExtractor {
  public constructor() {
    super(
      new MatchDetector('http://www.sat.gob.mx/cfd/3', cfdiNodeName, 'version', '3.2'),
      'The document is not a CFDI 3.2',
    );
  }

  public uniqueName(): string {
    return 'CFDI32';
  }

  public format(values: Record<string, string>): string {
    return `?${[
      `re=${formatRfcXml(values.re || '')}`,
      `rr=${formatRfcXml(values.rr || '')}`,
      `tt=${formatTotal10x6(values.tt || '')}`,
      `id=${values.id || ''}`,
    ].join('&')}`;
  }

  protected obtainValues(helper: DomHelper): Record<string, string> {
    // UUID is read first (same as PHP), it defines which error is thrown first
    const id = helper.getAttribute(
      cfdiNodeName,
      'cfdi:Complemento',
      'tfd:TimbreFiscalDigital',
      'UUID',
    );

    return {
      re: helper.getAttribute(cfdiNodeName, 'cfdi:Emisor', 'rfc'),
      rr: helper.getAttribute(cfdiNodeName, 'cfdi:Receptor', 'rfc'),
      tt: helper.getAttribute(cfdiNodeName, 'total'),
      id,
    };
  }
}
