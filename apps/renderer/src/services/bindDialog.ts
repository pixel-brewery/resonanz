// #region Imports
import { DestroyRef, effect, inject, untracked, type Signal, type Type } from '@angular/core';
import {
  Cancel,
  type DialogService,
  type IDialogConfig,
  type IDialogRef,
} from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
// #endregion

/**
 * Shows a Mosaik dialog while `open` is true and closes it when `open` turns false or the calling
 * injector is destroyed.
 *
 * @remarks
 * The caller's signal stays the single source of truth: an Escape or backdrop close attempt is
 * prevented and reported through `dismiss`, which decides whether `open` turns false. Must run in
 * an injection context, typically a presenter constructor.
 */
export function bindDialog<TData>(
  dialogs: DialogService,
  open: Signal<boolean>,
  view: Type<unknown>,
  config: Partial<IDialogConfig<TData>>,
  dismiss: () => void,
): void {
  let reference: IDialogRef<TData, unknown> | null = null;
  const close = (): void => {
    const current = reference;
    reference = null;
    // A detached overlay has no dialog element left to animate out.
    if (current?.overlayRef.hasAttached()) current.close(Cancel.none());
  };
  const show = (): void => {
    // The owner's signal and lifetime decide when the dialog closes, not a route change.
    reference = dialogs.show<TData, unknown>(view, { ...config, closeOnNavigation: false });
    reference.closeAttempted.subscribe((attempt) => {
      attempt.preventClose();
      dismiss();
    });
  };
  effect(() => {
    if (!open()) untracked(close);
    else if (!reference) untracked(show);
  });
  inject(DestroyRef).onDestroy(close);
}
