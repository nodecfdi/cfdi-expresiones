import type { DomHelper } from '../internal/dom_helper.js';
import { BaseExtractor } from '../internal/base_extractor.js';
import { MatchDetector } from '../internal/match_detector.js';
import {
  formatRetencionesReceptor,
  obtainRetencionesReceptor,
} from '../internal/retenciones_receptor.js';
import { retencionesNodeName } from '../utils/constants.js';
import { formatRfcXml } from './standards/format_rfc_xml.js';
import { formatSelloLast8 } from './standards/format_sello_last8.js';
import { formatTotal18x6 } from './standards/format_total18x6.js';

export class Retenciones20 extends BaseExtractor {
  public constructor() {
    super(
      new MatchDetector(
        'http://www.sat.gob.mx/esquemas/retencionpago/2',
        retencionesNodeName,
        'Version',
        '2.0',
      ),
      'The document is not a RET 2.0',
    );
  }

  public uniqueName(): string {
    return 'RET20';
  }

  public format(values: Record<string, string>): string {
    return `https://prodretencionverificacion.clouda.sat.gob.mx/?${[
      `id=${values.id || ''}`,
      `re=${formatRfcXml(values.re || '')}`,
      formatRetencionesReceptor(values),
      `tt=${formatTotal18x6(values.tt || '')}`,
      `fe=${formatSelloLast8(values.fe || '')}`,
    ].join('&')}`;
  }

  protected obtainValues(helper: DomHelper): Record<string, string> {
    return {
      id: helper.getAttribute(
        retencionesNodeName,
        'retenciones:Complemento',
        'tfd:TimbreFiscalDigital',
        'UUID',
      ),
      re: helper.getAttribute(retencionesNodeName, 'retenciones:Emisor', 'RfcE'),
      ...obtainRetencionesReceptor(helper, 'RfcR', 'NumRegIdTribR', 'RET 2.0'),
      tt: helper.getAttribute(retencionesNodeName, 'retenciones:Totales', 'MontoTotOperacion'),
      fe: helper.getAttribute(retencionesNodeName, 'Sello'),
    };
  }
}
