// #region Imports
import { afterRenderEffect, Directive, ElementRef, inject, input } from '@angular/core';
// #endregion

/** A Mosaik control that flips its own `isChecked` state when the user activates it. */
interface ICheckableElement extends HTMLElement {
  isChecked: boolean;
}

/**
 * Keeps a Mosaik toggle element controlled by its presenter state.
 *
 * @remarks
 * Mosaik toggles optimistically flip `isChecked` on activation. When the write that should follow
 * fails, the bound state never changes, so Angular never re-applies the input and the element keeps
 * the optimistic value. Once the write settles (`toggleSyncPending` turns false), this directive
 * writes the controlled value back onto the element.
 *
 * @example
 * ```html
 * <mosaik-toggle-button [isChecked]="item.on" [resonanzToggleSync]="item.on" [toggleSyncPending]="busy()" />
 * ```
 */
@Directive({ selector: '[resonanzToggleSync]' })
export class ToggleSyncDirective {
  private readonly _element = inject<ElementRef<ICheckableElement>>(ElementRef).nativeElement;

  /** The controlled checked state the element must show once no write is pending. */
  public readonly resonanzToggleSync = input.required<boolean>();

  /** True while the write triggered by the toggle is still running. */
  public readonly toggleSyncPending = input(false);

  public constructor() {
    afterRenderEffect(() => {
      const checked = this.resonanzToggleSync();
      if (this.toggleSyncPending() || !this._element.isConnected) return;
      if (this._element.isChecked !== checked) this._element.isChecked = checked;
    });
  }
}
