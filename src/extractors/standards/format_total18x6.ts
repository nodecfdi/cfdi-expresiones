import { formatNumber, toFloat } from '@nodecfdi/cfdi-core';

export const formatTotal18x6 = (input: string): string => {
  const formatted = formatNumber(toFloat(input), 6);
  let end = formatted.length;
  while (end > 0 && formatted[end - 1] === '0') {
    end -= 1;
  }

  const total = formatted.slice(0, end);

  return total.endsWith('.') ? `${total}0` : total;
};
