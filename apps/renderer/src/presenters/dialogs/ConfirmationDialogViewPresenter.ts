// #region Imports
import { Injectable, inject } from '@angular/core';
import { DIALOG_REF_DATA } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import type { IConfirmationDialogData } from './IConfirmationDialogData';
// #endregion

/** An explicit destructive confirmation; its opener owns authorization, mutation and progress. */
@Injectable()
export class ConfirmationDialogViewPresenter extends ViewPresenter {
  private readonly _data = inject<IConfirmationDialogData>(DIALOG_REF_DATA);
  public readonly title = this._data.title;
  public readonly description = this._data.description;
  public readonly details = this._data.details;
  public readonly warning = this._data.warning;
  public readonly confirmLabel = this._data.confirmLabel;
  public readonly confirmTestId = this._data.confirmTestId;
  public readonly blockedReason = this._data.blockedReason;
  public readonly busy = this._data.busy;
  public readonly cancelCommand = command<void>(() => {
    if (!this.busy()) this._data.cancel();
  });
  public readonly confirmCommand = command<void>(() => {
    if (!this.busy() && !this.blockedReason()) this._data.confirm();
  });
}
