import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export const filePath = (file: string): string => path.join(import.meta.dirname, '_files', file);

export const fileContent = (file: string): string =>
  existsSync(file) ? readFileSync(file, 'utf8') : '';

export const fileContentPath = (append: string): string => fileContent(filePath(append));
