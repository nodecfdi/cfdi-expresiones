import type { Document } from '@nodecfdi/cfdi-core';
import type { ExpressionExtractorInterface } from '../types.js';
import type { MatchDetector } from './match_detector.js';
import { UnmatchedDocumentError } from '../errors.js';
import { DomHelper } from './dom_helper.js';

/**
 * Shared behavior for extractors: document matching, unmatched validation and extract = format(obtain).
 */
export abstract class BaseExtractor implements ExpressionExtractorInterface {
  private readonly _matchDetector: MatchDetector;

  private readonly _unmatchedExceptionMessage: string;

  public constructor(matchDetector: MatchDetector, unmatchedExceptionMessage: string) {
    this._matchDetector = matchDetector;
    this._unmatchedExceptionMessage = unmatchedExceptionMessage;
  }

  public matches(document: Document): boolean {
    return this._matchDetector.matches(document);
  }

  public obtain(document: Document): Record<string, string> {
    if (!this.matches(document)) {
      throw new UnmatchedDocumentError(this._unmatchedExceptionMessage);
    }

    return this.obtainValues(new DomHelper(document));
  }

  public extract(document: Document): string {
    return this.format(this.obtain(document));
  }

  public abstract uniqueName(): string;

  public abstract format(values: Record<string, string>): string;

  protected abstract obtainValues(helper: DomHelper): Record<string, string>;
}
