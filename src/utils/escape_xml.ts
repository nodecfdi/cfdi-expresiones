const xmlEscapeMap: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  "'": '&apos;',
  '<': '&lt;',
  '>': '&gt;',
};

const escapeXml = (value: string): string =>
  value.replaceAll(/["&'<>]/g, (char) => xmlEscapeMap[char] ?? char);

export default escapeXml;
