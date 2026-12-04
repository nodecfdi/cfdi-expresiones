import type { Document } from '@nodecfdi/cfdi-core';
import type { ExpressionExtractorInterface } from '../types.js';
import { AttributeNotFoundError, UnmatchedDocumentError } from '../errors.js';
import DomHelper from '../internal/dom_helper.js';
import MatchDetector from '../internal/match_detector.js';
import { retencionesNodeName } from '../utils/constants.js';
import FormatForeignTaxId20 from './standards/format_foreign_tax_id20.js';
import FormatRfcXml from './standards/format_rfc_xml.js';
import FormatSelloLast8 from './standards/format_sello_last8.js';
import FormatTotal18x6 from './standards/format_total18x6.js';

const formatForeignTaxId20 = new FormatForeignTaxId20();
const formatRfcXml = new FormatRfcXml();
const formatTotal18x6 = new FormatTotal18x6();
const formatSelloLast8 = new FormatSelloLast8();

export default class Retenciones20 implements ExpressionExtractorInterface {
  private readonly _matchDetector: MatchDetector;

  public constructor() {
    this._matchDetector = new MatchDetector(
      'http://www.sat.gob.mx/esquemas/retencionpago/2',
      retencionesNodeName,
      'Version',
      '2.0',
    );
  }

  public uniqueName(): string {
    return 'RET20';
  }

  public matches(document: Document): boolean {
    return this._matchDetector.matches(document);
  }

  public obtain(document: Document): Record<string, string> {
    if (!this.matches(document)) {
      throw new UnmatchedDocumentError('The document is not a RET 2.0');
    }

    const helper = new DomHelper(document);

    const uuid = helper.getAttribute(
      retencionesNodeName,
      'retenciones:Complemento',
      'tfd:TimbreFiscalDigital',
      'UUID',
    );
    const rfcEmisor = helper.getAttribute(retencionesNodeName, 'retenciones:Emisor', 'RfcE');
    const { rfcReceptorKey, rfcReceptor } = this.obtainReceptorValues(helper);

    const total = helper.getAttribute(
      retencionesNodeName,
      'retenciones:Totales',
      'MontoTotOperacion',
    );
    const sello = helper.getAttribute(retencionesNodeName, 'Sello');

    return {
      id: uuid,
      re: rfcEmisor,
      [rfcReceptorKey]: rfcReceptor,
      tt: total,
      fe: sello,
    };
  }

  public extract(document: Document): string {
    return this.format(this.obtain(document));
  }

  public format(values: Record<string, string>): string {
    let receptorKey = 'rr';

    if (values.rr) {
      values[receptorKey] = this.formatRfc(values[receptorKey]);
    }

    if (values.nr) {
      receptorKey = 'nr';
      values.nr = this.formatForeignTaxId(values.nr);
    }

    return `https://prodretencionverificacion.clouda.sat.gob.mx/?${[
      `id=${values.id || ''}`,
      `re=${this.formatRfc(values.re || '')}`,
      `${receptorKey}=${values[receptorKey] || ''}`,
      `tt=${this.formatTotal(values.tt || '')}`,
      `fe=${this.formatSello(values.fe || '')}`,
    ].join('&')}`;
  }

  public formatForeignTaxId(foreignTaxId: string): string {
    return formatForeignTaxId20.formatForeignTaxId(foreignTaxId);
  }

  public formatRfc(rfc: string): string {
    return formatRfcXml.formatRfc(rfc);
  }

  public formatTotal(input: string): string {
    return formatTotal18x6.formatTotal(input);
  }

  public formatSello(sello: string): string {
    return formatSelloLast8.formatSello(sello);
  }

  private obtainReceptorValues(helper: DomHelper): { rfcReceptorKey: string; rfcReceptor: string } {
    let rfcReceptorKey = 'rr';
    let rfcReceptor = helper.findAttribute(
      retencionesNodeName,
      'retenciones:Receptor',
      'retenciones:Nacional',
      'RfcR',
    );

    if (rfcReceptor === null) {
      rfcReceptorKey = 'nr';
      rfcReceptor = helper.findAttribute(
        retencionesNodeName,
        'retenciones:Receptor',
        'retenciones:Extranjero',
        'NumRegIdTribR',
      );
    }

    if (rfcReceptor === null) {
      throw new AttributeNotFoundError('RET 2.0 receiver tax id cannot be found');
    }

    return {
      rfcReceptorKey,
      rfcReceptor,
    };
  }
}
