import type { DomHelper } from '../../internal/dom_helper.js';
import { BaseExtractor } from '../../internal/base_extractor.js';
import { cfdiNodeName } from '../../utils/constants.js';
import { formatRfcXml } from './format_rfc_xml.js';
import { formatSelloLast8 } from './format_sello_last8.js';
import { formatTotal18x6 } from './format_total18x6.js';

/**
 * Especificación técnica del código de barras bidimensional a incorporar en la representación impresa.
 * Esta versión se utiliza desde CFDI 3.3 vigente a partir de 2017-07-01.
 */
export abstract class Comprobante20170701 extends BaseExtractor {
  public format(values: Record<string, string>): string {
    return `https://verificacfdi.facturaelectronica.sat.gob.mx/default.aspx?${[
      `id=${values.id || ''}`,
      `re=${formatRfcXml(values.re || '')}`,
      `rr=${formatRfcXml(values.rr || '')}`,
      `tt=${formatTotal18x6(values.tt || '')}`,
      `fe=${formatSelloLast8(values.fe || '')}`,
    ].join('&')}`;
  }

  protected obtainValues(helper: DomHelper): Record<string, string> {
    return {
      id: helper.getAttribute(cfdiNodeName, 'cfdi:Complemento', 'tfd:TimbreFiscalDigital', 'UUID'),
      re: helper.getAttribute(cfdiNodeName, 'cfdi:Emisor', 'Rfc'),
      rr: helper.getAttribute(cfdiNodeName, 'cfdi:Receptor', 'Rfc'),
      tt: helper.getAttribute(cfdiNodeName, 'Total'),
      fe: helper.getAttribute(cfdiNodeName, 'Sello'),
    };
  }
}
