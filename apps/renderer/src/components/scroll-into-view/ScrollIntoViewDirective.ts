// #region Imports
import { DOCUMENT } from '@angular/common';
import { Directive, inject, input } from '@angular/core';
// #endregion

/**
 * Smoothly scrolls the document element with the given id to the start of its scroll container when
 * the host is clicked.
 *
 * @remarks
 * Pure DOM coordination for in-page navigation: the presenter tracks the selected target, this
 * directive only moves the viewport. A missing target is ignored.
 */
@Directive({
  selector: '[resonanzScrollIntoView]',
  host: { '(click)': 'scroll()' },
})
export class ScrollIntoViewDirective {
  private readonly _document = inject(DOCUMENT);
  /** The id of the element brought into view. */
  public readonly targetId = input.required<string>({ alias: 'resonanzScrollIntoView' });

  protected scroll(): void {
    this._document
      .getElementById(this.targetId())
      ?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
}
