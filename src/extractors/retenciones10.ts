import type { DomHelper } from '../internal/dom_helper.js';
import { BaseExtractor } from '../internal/base_extractor.js';
import { MatchDetector } from '../internal/match_detector.js';
import {
  formatRetencionesReceptor,
  obtainRetencionesReceptor,
} from '../internal/retenciones_receptor.js';
import { retencionesNodeName } from '../utils/constants.js';
import { formatRfcXml } from './standards/format_rfc_xml.js';
import { formatTotal10x6 } from './standards/format_total10x6.js';

export class Retenciones10 extends BaseExtractor {
  public constructor() {
    super(
      new MatchDetector(
        'http://www.sat.gob.mx/esquemas/retencionpago/1',
        retencionesNodeName,
        'Version',
        '1.0',
      ),
      'The document is not a RET 1.0',
    );
  }

  public uniqueName(): string {
    return 'RET10';
  }

  public format(values: Record<string, string>): string {
    return `?${[
      `re=${formatRfcXml(values.re || '')}`,
      formatRetencionesReceptor(values),
      `tt=${formatTotal10x6(values.tt || '')}`,
      `id=${values.id || ''}`,
    ].join('&')}`;
  }

  /**
   * Same as PHP: values are read in order UUID, Emisor, Receptor, Total (affects which error is thrown first)
   * and `tt` is returned already formatted.
   */
  protected obtainValues(helper: DomHelper): Record<string, string> {
    const id = helper.getAttribute(
      retencionesNodeName,
      'retenciones:Complemento',
      'tfd:TimbreFiscalDigital',
      'UUID',
    );
    const re = helper.getAttribute(retencionesNodeName, 'retenciones:Emisor', 'RFCEmisor');
    const receptor = obtainRetencionesReceptor(helper, 'RFCRecep', 'NumRegIdTrib', 'RET 1.0');
    const total = helper.getAttribute(
      retencionesNodeName,
      'retenciones:Totales',
      'montoTotOperacion',
    );

    return { re, ...receptor, tt: formatTotal10x6(total), id };
  }
}
