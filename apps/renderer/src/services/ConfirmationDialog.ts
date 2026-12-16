// #region Imports
import { Injectable, inject, type Signal } from '@angular/core';
import { DialogService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import type { IConfirmationDialogData } from '../presenters/dialogs/IConfirmationDialogData';
import { ConfirmationDialogView } from '../views/dialogs/ConfirmationDialogView';
import { bindDialog } from './bindDialog';
// #endregion

/** Opens an explicit destructive confirmation through Mosaik's dialog service. */
@Injectable({ providedIn: 'root' })
export class ConfirmationDialog {
  private readonly _dialogs = inject(DialogService);

  /** Shows the dialog while `open` is true; call from a presenter's injection context. */
  public bind(open: Signal<boolean>, data: IConfirmationDialogData): void {
    bindDialog(
      this._dialogs,
      open,
      ConfirmationDialogView,
      {
        id: data.confirmTestId,
        data,
        hasBackdrop: true,
        backdropStrategy: 'own',
        pressEscapeToClose: true,
        clickOutsideToClose: true,
        size: { width: '560px' },
        maxSize: { width: '100vw', height: '100vh' },
      },
      () => {
        if (!data.busy()) data.cancel();
      },
    );
  }
}
