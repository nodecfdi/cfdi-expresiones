// Copyright (c) Nodecfdi. All rights reserved. Licensed under the MIT license.

/**
 * Librería que contiene objetos de ayuda para crear expresiones de CFDI 3.2,
 * CFDI 3.3, CFDI 4.0, RET 2.0 y RET 1.0 de acuerdo a la información técnica del SAT en el Anexo 20.
 */
export { default as DiscoverExtractor } from './discover_extractor.js';
export { default as Comprobante32 } from './extractors/comprobante32.js';
export { default as Comprobante33 } from './extractors/comprobante33.js';
export { default as Comprobante40 } from './extractors/comprobante40.js';
export { default as Retenciones10 } from './extractors/retenciones10.js';
export { default as Retenciones20 } from './extractors/retenciones20.js';
export { default as Comprobante20170701 } from './extractors/standards/comprobante20170701.js';
export { default as FormatForeignTaxId20 } from './extractors/standards/format_foreign_tax_id20.js';
export { default as FormatRfcXml } from './extractors/standards/format_rfc_xml.js';
export { default as FormatSelloLast8 } from './extractors/standards/format_sello_last8.js';
export { default as FormatTotal10x6 } from './extractors/standards/format_total10x6.js';
export { default as FormatTotal18x6 } from './extractors/standards/format_total18x6.js';
export { default as MatchDetector } from './internal/match_detector.js';
