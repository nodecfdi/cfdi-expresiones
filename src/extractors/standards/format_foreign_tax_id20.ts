import { escapeXml } from '../../utils/escape_xml.js';

export const formatForeignTaxId20 = (foreignTaxId: string): string => {
  // Codificar
  let foreignTaxIdResult = escapeXml(foreignTaxId);
  // Usar hasta un máximo de 20 posiciones
  foreignTaxIdResult = foreignTaxIdResult.slice(0, 20);
  // Crear un padding para establecer a 20 posiciones
  foreignTaxIdResult = foreignTaxIdResult.padStart(20, '0');

  return foreignTaxIdResult;
};
