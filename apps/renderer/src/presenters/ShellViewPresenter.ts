// #region Imports
import { Injectable, inject, signal } from '@angular/core';
import { form, maxLength, required } from '@angular/forms/signals';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import { AppearanceService } from '../services/AppearanceService';
import { CaptureStore } from '../services/CaptureStore';
import { LanguageService } from '../services/LanguageService';
import { MiniRecorderProjection } from '../services/MiniRecorderProjection';
import { NavigationHistory } from '../services/NavigationHistory';
import { ShellStore } from '../services/ShellStore';
import { WindowToolbar } from '../services/WindowToolbar';
// #endregion

/** Presents the desktop shell: sidebar, unified window toolbar, routed workspace and status bar. */
@Injectable()
export class ShellViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _collectionModel = signal({ name: '' });
  private readonly _creatingCollection = signal(false);
  private readonly _savingCollection = signal(false);
  public readonly shell = inject(ShellStore);
  public readonly capture = inject(CaptureStore);
  public readonly toolbar = inject(WindowToolbar);
  public readonly history = inject(NavigationHistory);
  public readonly creatingCollection = this._creatingCollection.asReadonly();
  public readonly savingCollection = this._savingCollection.asReadonly();
  public readonly collectionForm = form(this._collectionModel, (schema) => {
    required(schema.name);
    maxLength(schema.name, 80);
  });
  public readonly openCaptureCommand = command<void>(() => this.shell.openCapture());
  public readonly toggleCollectionEditorCommand = command<void>(() =>
    this._creatingCollection.update((creating) => !creating),
  );
  public readonly createCollectionCommand = command<void>(() => void this.createCollection());
  public readonly backCommand = command<void>(() => this.history.back(), this.history.canGoBack);
  public readonly forwardCommand = command<void>(
    () => this.history.forward(),
    this.history.canGoForward,
  );
  public readonly continueAfterSilenceCommand = command<void>(() =>
    this.capture.continueAfterSilence(),
  );
  public readonly stopCaptureCommand = command<void>(() => void this.capture.stop());
  // #endregion

  public constructor() {
    super();
    // Appearance, language and the mini recorder projection follow the shell's lifetime.
    inject(AppearanceService);
    inject(LanguageService);
    inject(MiniRecorderProjection);
  }

  /** Loads the desktop projection when the shell mounts. */
  public override initialize(): void {
    super.initialize();
    void this.shell.initialize();
  }

  /** Creates a named collection once, then closes the editor. */
  private async createCollection(): Promise<void> {
    if (this.collectionForm().invalid() || this._savingCollection()) return;
    this._savingCollection.set(true);
    try {
      await this.shell.library.createCollection(this._collectionModel().name);
      this._collectionModel.set({ name: '' });
      this._creatingCollection.set(false);
    } catch (error) {
      this.shell.library.report(error);
    } finally {
      this._savingCollection.set(false);
    }
  }
}
