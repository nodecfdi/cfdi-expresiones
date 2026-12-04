import type { DomHelper } from './dom_helper.js';
import { AttributeNotFoundError } from '../errors.js';
import { formatForeignTaxId20 } from '../extractors/standards/format_foreign_tax_id20.js';
import { formatRfcXml } from '../extractors/standards/format_rfc_xml.js';
import { retencionesNodeName } from '../utils/constants.js';

/**
 * Obtain the receiver tax id as an entry `rr` (mexican RFC) or `nr` (foreign tax id).
 */
export const obtainRetencionesReceptor = (
  helper: DomHelper,
  rfcAttribute: string,
  foreignTaxIdAttribute: string,
  documentLabel: string,
): Record<string, string> => {
  const rfc = helper.findAttribute(
    retencionesNodeName,
    'retenciones:Receptor',
    'retenciones:Nacional',
    rfcAttribute,
  );
  if (rfc !== null) {
    return { rr: rfc };
  }

  const foreignTaxId = helper.findAttribute(
    retencionesNodeName,
    'retenciones:Receptor',
    'retenciones:Extranjero',
    foreignTaxIdAttribute,
  );
  if (foreignTaxId !== null) {
    return { nr: foreignTaxId };
  }

  throw new AttributeNotFoundError(`${documentLabel} receiver tax id cannot be found`);
};

/**
 * Format the receiver expression part, `nr` takes precedence over `rr`.
 */
export const formatRetencionesReceptor = (values: Record<string, string>): string =>
  values.nr ? `nr=${formatForeignTaxId20(values.nr)}` : `rr=${formatRfcXml(values.rr || '')}`;
