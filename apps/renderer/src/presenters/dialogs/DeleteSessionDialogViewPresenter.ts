// #region Imports
import { Injectable, computed, inject } from '@angular/core';
import { DIALOG_REF_DATA } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import { TranslateFacade } from '../../services/TranslateFacade';
import type { IDeleteSessionDialogData } from './IDeleteSessionDialogData';
// #endregion

/** Describes the local content a session deletion removes; the opener owns the mutation. */
@Injectable()
export class DeleteSessionDialogViewPresenter extends ViewPresenter {
  private readonly _intl = inject(TranslateFacade);
  private readonly _data = inject<IDeleteSessionDialogData>(DIALOG_REF_DATA);
  public readonly session = this._data.session;
  public readonly busy = this._data.busy;
  public readonly transcriptDetails = computed(() => {
    const details = this._data.details();
    if (!details) return this._intl.t('loc.resonanz.delete.detailsUnknown');
    const count = this._intl.number(details.wordCount);
    switch (details.transcriptState) {
      case 'empty':
        return this._intl.t('loc.resonanz.delete.none');
      case 'partial':
        return this._intl.t('loc.resonanz.delete.transcriptPartial', count);
      case 'ready':
        return this._intl.t('loc.resonanz.delete.transcriptComplete', count);
      default:
        return this._intl.t('loc.resonanz.delete.transcriptUnknown', count);
    }
  });
  public readonly analysisDetails = computed(() => {
    const details = this._data.details();
    if (!details) return this._intl.t('loc.resonanz.delete.detailsUnknown');
    if (!details.analysisAvailable && !details.questionCount && !details.markerCount)
      return this._intl.t('loc.resonanz.delete.none');
    return this._intl.t(
      details.analysisAvailable
        ? 'loc.resonanz.delete.withAnalysis'
        : 'loc.resonanz.delete.withoutAnalysis',
      this._intl.number(details.questionCount),
      this._intl.number(details.markerCount),
    );
  });
  public readonly confirmCommand = command<void>(() => this._data.confirm());
  public readonly cancelCommand = command<void>(() => this._data.cancel());
}
