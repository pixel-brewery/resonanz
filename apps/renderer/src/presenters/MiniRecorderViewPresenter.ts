// #region Imports
import { DestroyRef, Injectable, effect, inject, signal } from '@angular/core';
import { ThemeService } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import {
  initialMiniRecorderSnapshot,
  type IMiniRecorderSnapshot,
  type MiniRecorderMode,
} from '@resonanz/contracts';
import { DesktopApi } from '../services/DesktopApi';
import { TranslateFacade } from '../services/TranslateFacade';
// #endregion

/** An action the passive mini recorder forwards to the main renderer's capture owner. */
export type MiniRecorderAction = 'mark' | 'pause' | 'stop' | 'open' | 'undo';

/**
 * Presents the passive native mini recorder surface.
 *
 * @remarks
 * It runs in its own bootstrap (`MiniRecorderConfig`), which deliberately has no router, capture,
 * storage, media or account owner. It therefore only uses root services that need nothing but
 * Mosaik's translation and theme providers: the typed desktop transport, the translation facade
 * and the theme service. Main owns the projected snapshot; this presenter only forwards actions.
 */
@Injectable()
export class MiniRecorderViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _api = inject(DesktopApi);
  private readonly _intl = inject(TranslateFacade);
  private readonly _theme = inject(ThemeService);
  private readonly _media = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly _systemDark = signal(this._media.matches);
  private readonly _state = signal<IMiniRecorderSnapshot>(initialMiniRecorderSnapshot);
  private readonly _error = signal<string | null>(null);
  private _version = 0;
  public readonly snapshot = this._state.asReadonly();
  public readonly error = this._error.asReadonly();
  public readonly actCommand = command<MiniRecorderAction>((action) => void this.act(action));
  public readonly resizeCommand = command<MiniRecorderMode>((mode) => void this.resize(mode));
  // #endregion

  public constructor() {
    super();
    const changed = (event: MediaQueryListEvent): void => this._systemDark.set(event.matches);
    this._media.addEventListener('change', changed);
    const unsubscribe = this._api.onEvent((event) => {
      if (event.type === 'mini.state') {
        this._version++;
        this._state.set(event.snapshot);
      }
    });
    const version = this._version;
    void this._api
      .request('mini.get', {})
      .then((snapshot) => {
        if (version === this._version) this._state.set(snapshot);
      })
      .catch((error) => this.report(error));
    effect(() => {
      const snapshot = this.snapshot();
      this._intl.setLanguage(snapshot.language);
      const mode =
        snapshot.appearance === 'system'
          ? this._systemDark()
            ? 'dark'
            : 'light'
          : snapshot.appearance;
      this._theme.applyTheme(mode);
      document.documentElement.style.colorScheme = mode;
    });
    inject(DestroyRef).onDestroy(() => {
      unsubscribe();
      this._version++;
      this._media.removeEventListener('change', changed);
    });
  }

  /** Forwards an action for the projected session; inactive snapshots ignore it. */
  private async act(action: MiniRecorderAction): Promise<void> {
    const { sessionId, active } = this.snapshot();
    if (!active || !sessionId) return;
    this._error.set(null);
    try {
      await this._api.request('mini.action', { sessionId, action });
    } catch (error) {
      this.report(error);
    }
  }

  /** Asks Main to fit the native window to the recorder's presentation mode. */
  private async resize(mode: MiniRecorderMode): Promise<void> {
    try {
      await this._api.request('mini.resize', { mode });
    } catch (error) {
      this.report(error);
    }
  }

  private report(error: unknown): void {
    this._error.set(
      this._intl.message(error instanceof Error ? error.message : 'loc.resonanz.error.operation'),
    );
  }
}
