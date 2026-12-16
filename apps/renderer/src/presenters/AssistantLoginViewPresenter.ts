// #region Imports
import { Injectable, inject } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import { SettingsViewPresenter } from './SettingsViewPresenter';
// #endregion

/** Presents the current account challenge; the page presenter owns the native operation. */
@Injectable()
export class AssistantLoginViewPresenter extends ViewPresenter {
  // #region Fields
  public readonly page = inject(SettingsViewPresenter);
  public readonly openLoginCommand = command<void>(() => void this.page.openLogin());
  public readonly respondLoginCommand = command<void>(() => void this.page.respondLogin());
  public readonly cancelLoginCommand = command<void>(() => void this.page.cancelLogin());
  // #endregion
}
