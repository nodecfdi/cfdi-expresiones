import { formatNumber, toFloat } from '@nodecfdi/cfdi-core';

export const formatTotal18x6 = (input: string): string => {
  const total = formatNumber(toFloat(input), 6).replace(/0+$/, '');

  return total.endsWith('.') ? `${total}0` : total;
};
