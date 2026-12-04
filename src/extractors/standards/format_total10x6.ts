import { formatNumber, toFloat } from '@nodecfdi/cfdi-core';

export const formatTotal10x6 = (input: string): string =>
  formatNumber(toFloat(input), 6).padStart(17, '0');
