// #region Imports
import { Directive, input, output } from '@angular/core';
// #endregion

/**
 * Reports the platform undo shortcut (Cmd+Z / Ctrl+Z, without Shift) anywhere in the window.
 *
 * @remarks
 * While enabled, the shortcut's default action is prevented and `undoShortcut` is emitted. While
 * disabled, the key passes through untouched. It does not exempt text fields; surfaces with editable
 * text should use a filter such as `CaptureUndoDirective` instead.
 *
 * @example
 * ```html
 * <resonanz-mini-recorder [resonanzUndoShortcut]="canUndo()" (undoShortcut)="undo()" />
 * ```
 */
@Directive({
  selector: '[resonanzUndoShortcut]',
  host: { '(window:keydown)': 'keydown($event)' },
})
export class UndoShortcutDirective {
  /** Whether the shortcut is currently handled. */
  public readonly resonanzUndoShortcut = input(false);

  /** Emits once per handled shortcut press. */
  public readonly undoShortcut = output<void>();

  protected keydown(event: KeyboardEvent): void {
    if (
      !(event.metaKey || event.ctrlKey) ||
      event.shiftKey ||
      event.key.toLowerCase() !== 'z' ||
      !this.resonanzUndoShortcut()
    )
      return;
    event.preventDefault();
    this.undoShortcut.emit();
  }
}
