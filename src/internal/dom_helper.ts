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
    const value = this.findAttribute(...path);
    if (value === null) {
      const attribute = path.pop();
      throw new AttributeNotFoundError(`Attribute ${path.join('/')}@${attribute} not found`);
    }

    return value;
  }

  public findAttribute(...path: string[]): string | null {
    const attribute = path.pop();
    if (!attribute) {
      return null;
    }

    const element = this.findElement(...path);
    if (!element?.hasAttribute(attribute)) {
      return null;
    }

    return element.getAttribute(attribute);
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
    const element = this.rootElement();
    if (name !== element.nodeName) {
      return null;
    }

    let childElement: Element | null = element;
    for (const childName of childNames) {
      childElement = this.findFirstChildByName(childElement, childName);
      if (!childElement) {
        return null;
      }
    }

    return childElement;
  }

  public findFirstChildByName(parent: Element, name: string): Element | null {
    for (let child = parent.firstChild; child; child = child.nextSibling) {
      if (child.nodeType === 1 && name === child.nodeName) {
        return child as Element;
      }
    }

    return null;
  }
}
