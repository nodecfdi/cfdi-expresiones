import type { Document, Element } from '@nodecfdi/cfdi-core';
import { AttributeNotFoundError, ElementNotFoundError } from '../errors.js';

export class DomHelper {
  private readonly _document: Document;

  public constructor(document: Document) {
    this._document = document;
  }

  public rootElement(): Element {
    if (!this._document.documentElement) {
      throw new SyntaxError('DOMDocument does not have root element');
    }

    return this._document.documentElement;
  }

  public getAttribute(...path: string[]): string {
    if (path.length === 0) {
      throw new SyntaxError('Attribute path cannot be empty');
    }

    const value = this.findAttribute(...path);
    if (value === null) {
      throw new AttributeNotFoundError(
        `Attribute ${path.slice(0, -1).join('/')}@${path.at(-1)} not found`,
      );
    }

    return value;
  }

  public findAttribute(...path: string[]): string | null {
    const attribute = path.pop();
    if (!attribute) {
      return null;
    }

    const element = this.findElement(...path);

    return element?.hasAttribute(attribute) ? element.getAttribute(attribute) : null;
  }

  public getElement(...path: string[]): Element {
    const element = this.findElement(...path);
    if (!element) {
      throw new ElementNotFoundError(`Element ${path.join('/')} not found`);
    }

    return element;
  }

  public findElement(...path: string[]): Element | null {
    const [name, ...childNames] = path;
    let element: Element | null = this.rootElement();
    if (name !== element.nodeName) {
      return null;
    }

    for (const childName of childNames) {
      element = this.findFirstChildByName(element, childName);
      if (!element) {
        return null;
      }
    }

    return element;
  }

  private findFirstChildByName(parent: Element, name: string): Element | null {
    for (let child = parent.firstChild; child; child = child.nextSibling) {
      if (child.nodeType === 1 && name === child.nodeName) {
        return child as Element;
      }
    }

    return null;
  }
}
