const xmlEscapeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};

/**
 * Equivalent to PHP `htmlentities($value, ENT_XML1)`: quotes are not converted
 * because ENT_XML1 alone does not include ENT_COMPAT / ENT_QUOTES flags.
 */
export const escapeXml = (value: string): string =>
  value.replaceAll(/[&<>]/g, (char) => xmlEscapeMap[char] ?? char);
