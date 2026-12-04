const xmlEscapeMap: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  "'": '&apos;',
  '<': '&lt;',
  '>': '&gt;',
};

export const escapeXml = (value: string): string =>
  value.replaceAll(/["&'<>]/g, (char) => xmlEscapeMap[char] ?? char);
