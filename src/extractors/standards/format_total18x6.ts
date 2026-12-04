import { formatNumber, toFloat } from '@nodecfdi/cfdi-core';
import { rtrim } from '../../utils/rtrim.js';

export const formatTotal18x6 = (input: string): string => {
  let total = rtrim(formatNumber(toFloat(input), 6), '0');
  if (total.endsWith('.')) {
    total += '0';
  }

  return total;
};
