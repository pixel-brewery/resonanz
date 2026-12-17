// #region Imports
import { Injectable, computed, inject, signal } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import { isTranslationKey } from '@resonanz/intl';
import type { ITranscriptEntry } from '../components/transcript-panel/TranscriptPanelComponent';
import { ShellStore } from '../services/ShellStore';
import { TranslateFacade } from '../services/TranslateFacade';
import { SessionViewPresenter } from './SessionViewPresenter';
// #endregion

/**
 * Presents processing recovery: it preserves usable source audio/text and offers explicit,
 * account-scoped next actions.
 */
@Injectable()
export class SessionRecoveryViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _intl = inject(TranslateFacade);
  private readonly _shell = inject(ShellStore);
  private readonly _now = signal(Date.now());
  private readonly _clock = setInterval(() => this._now.set(Date.now()), 15_000);
  public readonly page = inject(SessionViewPresenter);
  public readonly assistant = this._shell.assistantName;
  public readonly status = this._shell.assistantStatus;
  public readonly retryAt = computed(
    () => this.page.session()?.pipeline?.analysis?.retryAt ?? null,
  );
  public readonly retryWait = computed(() => {
    const dueAt = this.retryAt();
    if (!dueAt) return this._intl.t('loc.resonanz.recovery.manualRetry');
    const minutes = Math.max(0, Math.ceil((Date.parse(dueAt) - this._now()) / 60_000));
    return minutes > 0
      ? this._intl.t('loc.resonanz.recovery.retryMinutes', minutes)
      : this._intl.t('loc.resonanz.recovery.checking');
  });
  public readonly stage = computed(() => this.page.processingActivity()?.stage ?? 'analysis');
  public readonly running = computed(() => this.page.processingActivity()?.state === 'running');
  public readonly settled = computed(
    () => !this.page.processingActivity() && this.page.hasTranscript(),
  );
  public readonly title = computed(() => {
    const activity = this.page.processingActivity();
    if (activity?.state === 'running') return this._intl.t(activity.label);
    if (this.settled()) return this._intl.t('loc.resonanz.processing.transcriptReady');
    return this.stage() === 'transcription'
      ? this._intl.t('loc.resonanz.recovery.transcriptionTitle')
      : !this.status()
        ? this._intl.t('loc.resonanz.recovery.assistantAttention', this.assistant())
        : !this.status()?.installed
          ? this._intl.t('loc.resonanz.recovery.assistantMissing', this.assistant())
          : !this.status()?.authenticated
            ? this._intl.t('loc.resonanz.recovery.assistantSignedOut', this.assistant())
            : this._intl.t('loc.resonanz.recovery.assistantAttention', this.assistant());
  });
  public readonly error = computed(
    () => this.page.session()?.pipeline?.[this.stage()]?.error ?? '',
  );
  public readonly technicalError = computed(
    () => Boolean(this.error()) && !isTranslationKey(this.error()),
  );
  public readonly loginLabel = computed(() =>
    !this.status()
      ? this._intl.t('loc.resonanz.nav.notChecked')
      : this.status()?.authenticated
        ? this._intl.t('loc.resonanz.auth.signedIn')
        : this._intl.t('loc.resonanz.auth.required'),
  );
  public readonly retryCommand = command<void>(() => void this.retry());
  public readonly copyDiagnosticsCommand = command<void>(
    () =>
      void this.page.copy(
        `${this.assistant()}\n${this.status()?.executable ?? ''}\n${this.loginLabel()}`,
      ),
  );
  public readonly cancelAnalysisRetryCommand = command<void>(
    () => void this.page.cancelAnalysisRetry(),
  );
  public readonly openAnalysisCommand = command<void>(() => void this.page.selectTab('analysis'));
  public readonly togglePlaybackCommand = command<void>(() => void this.page.togglePlayback());
  public readonly copyTranscriptCommand = command<void>(() => void this.page.copyTranscript());
  public readonly setTranscriptSearchCommand = command<string>((query) =>
    this.page.setTranscriptSearch(query),
  );
  public readonly selectTranscriptCommand = command<ITranscriptEntry>(
    (entry) => void this.page.selectTranscript(entry),
  );
  // #endregion

  /** Stops the retry countdown clock with the View. */
  public override dispose(): void {
    clearInterval(this._clock);
    super.dispose();
  }

  /** Retries the stage that needs attention. */
  private async retry(): Promise<void> {
    if (this.stage() === 'transcription') await this.page.transcribe();
    else await this.page.analyze();
  }
}
