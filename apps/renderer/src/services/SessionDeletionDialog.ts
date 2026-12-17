// #region Imports
import { Injectable, inject, type Signal } from '@angular/core';
import { DialogService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import type { IDeleteSessionDialogData } from '../presenters/dialogs/IDeleteSessionDialogData';
import { DeleteSessionDialogView } from '../views/dialogs/DeleteSessionDialogView';
import { bindDialog } from './bindDialog';
// #endregion

/** Opens the session deletion confirmation through Mosaik's dialog service. */
@Injectable({ providedIn: 'root' })
export class SessionDeletionDialog {
  private readonly _dialogs = inject(DialogService);

  /** Shows the dialog while `open` is true; call from a presenter's injection context. */
  public bind(open: Signal<boolean>, data: IDeleteSessionDialogData): void {
    bindDialog(
      this._dialogs,
      open,
      DeleteSessionDialogView,
      {
        id: 'delete-session-dialog',
        data,
        hasBackdrop: true,
        backdropStrategy: 'own',
        pressEscapeToClose: true,
        clickOutsideToClose: true,
        size: { width: '440px' },
        maxSize: { width: '100vw', height: '100vh' },
      },
      data.cancel,
    );
  }
}
