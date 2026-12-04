import type { Document } from '@nodecfdi/cfdi-core';
import { UnmatchedDocumentError } from '../errors.js';

export class MatchDetector {
  public constructor(
    public namespaceUri: string,
    public elementName: string,
    public versionName: string,
    public versionValue: string,
  ) {}

  public check(document?: Document): void {
    const mismatch = this.findMismatch(document);
    if (mismatch !== null) {
      throw new UnmatchedDocumentError(mismatch);
    }
  }

  public matches(document?: Document): boolean {
    return this.findMismatch(document) === null;
  }

  /**
   * Return the reason why the document does not match, or null when it matches
   */
  private findMismatch(document?: Document): string | null {
    const documentElement = document?.documentElement;
    if (!documentElement) {
      return 'Document does not have root element';
    }

    if (documentElement.namespaceURI !== this.namespaceUri) {
      return 'Document root element namespace does not match';
    }

    if (documentElement.nodeName !== this.elementName) {
      return 'Document root element name does not match';
    }

    if (documentElement.getAttribute(this.versionName) !== this.versionValue) {
      return 'Document root element version attribute does not match';
    }

    return null;
  }
}
