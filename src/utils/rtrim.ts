const rtrim = (string_: string, chart?: string): string => {
  const resultChart = chart
    ? chart.replaceAll(/([$()*+./:?[\]^{}])/g, String.raw`\$1`)
    : ' \\s\u{A0}';

  const re = new RegExp(`[${resultChart}]+$`, 'g');

  return string_.replace(re, '');
};

export default rtrim;
