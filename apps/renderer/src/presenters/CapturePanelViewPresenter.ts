// #region Imports
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import type { IProcessingStep, ISession } from '@resonanz/contracts';
import type { IPipelineItem } from '../components/pipeline-steps/PipelineStepsComponent';
import { markerLabels, type MarkerKind } from '../components/visualization/VisualizationModels';
import { CaptureStore } from '../services/CaptureStore';
import { DesktopApi } from '../services/DesktopApi';
import { NativeTranscriptionService } from '../services/NativeTranscriptionService';
import { ShellStore } from '../services/ShellStore';
import { TranslateFacade } from '../services/TranslateFacade';
import {
  isSessionProcessing,
  needsSessionAttention,
  sessionDisplayState,
} from './sessionProcessing';
import { isMyTask } from './sessionVisualization';
// #endregion

/** A saved session the panel opens in the main window, optionally on a specific tab. */
export interface ICapturePanelOpenRequest {
  readonly id: string;
  readonly tab?: string;
}

/**
 * Presents the tray capture popover: real capture controls on the single shared media owner, the
 * last saved session's processing and the most recent recordings.
 *
 * @remarks
 * The popover's intrinsic height drives the native tray window size while the tray presents it.
 * Closing it, or leaving it for the main window, stops that sizing first so a late measurement
 * cannot resize a hidden or repurposed window.
 */
@Injectable()
export class CapturePanelViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _intl = inject(TranslateFacade);
  private readonly _api = inject(DesktopApi);
  private readonly _transcription = inject(NativeTranscriptionService);
  private readonly _router = inject(Router);
  private readonly _session = signal<ISession | null>(null);
  private readonly _lastId = signal<string | null>(null);
  private readonly _title = signal({ text: '' });
  private _version = 0;
  private _titleId: string | null = null;
  private _closing = false;
  private _resizing = false;
  private _pendingHeight: number | null = null;
  public readonly capture = inject(CaptureStore);
  public readonly shell = inject(ShellStore);
  public readonly titleForm = form(this._title);
  public readonly session = this._session.asReadonly();
  public readonly transcribing = computed(
    () => this._lastId() !== null && this._transcription.activeSessionId() === this._lastId(),
  );
  public readonly markerKinds: readonly MarkerKind[] = ['decision', 'task', 'question'];
  public readonly markerLabels = markerLabels;
  public readonly level = computed(() =>
    this.capture.mode() === 'conversation'
      ? this.capture.live().microphoneLevel
      : this.capture.recording().microphoneLevel,
  );
  public readonly shortcuts = /Mac/u.test(navigator.userAgent)
    ? { record: '⌥⌘R', mark: '⌥⌘M', open: '⌘O', quit: '⌘Q', voice: '⌥⌘Space' }
    : {
        record: 'Ctrl+Alt+R',
        mark: 'Ctrl+Alt+M',
        open: 'Ctrl+O',
        quit: 'Alt+F4',
        voice: 'Ctrl+Alt+Space',
      };
  public readonly recent = computed(() =>
    this.shell.library
      .sessions()
      .slice(0, 3)
      .map((item) => {
        const state = sessionDisplayState(item);
        const progress =
          item.pipeline?.transcription?.state === 'running'
            ? item.pipeline.transcription.progress
            : item.pipeline?.analysis?.state === 'running'
              ? item.pipeline.analysis.progress
              : undefined;
        return {
          ...item,
          state,
          processing: isSessionProcessing(state),
          attention: needsSessionAttention(state),
          progress,
          detail:
            state === 'transcribing'
              ? progress === undefined
                ? this._intl.t('loc.resonanz.pipeline.transcribing')
                : this._intl.t(
                    'loc.resonanz.pipeline.transcriptionPercent',
                    this._intl.number(progress),
                  )
              : state === 'analyzing' || state === 'busy'
                ? this._intl.t('loc.resonanz.capture.analysisPending')
                : state === 'analysisWaiting'
                  ? this._intl.t(
                      'loc.resonanz.library.waitingFor',
                      item.pipeline?.analysis?.provider === 'claude'
                        ? 'Claude Code'
                        : item.pipeline?.analysis?.provider === 'codex'
                          ? 'Codex'
                          : this.shell.assistantName(),
                    )
                  : needsSessionAttention(state)
                    ? this._intl.t('loc.resonanz.library.attention')
                    : this._intl.durationLabel(item.durationMs) +
                      ' · ' +
                      this._intl.t('loc.resonanz.common.readyLabel'),
        };
      }),
  );
  public readonly savedState = computed(() => {
    const session = this.session();
    return session ? sessionDisplayState(session) : 'saved';
  });
  public readonly assignedTasks = computed(() => {
    const settings = this.shell.library.settings();
    return (
      this.session()?.analysis?.tasks.filter((task) =>
        isMyTask(task, settings.userName ?? '', settings.addressedAs ?? ''),
      ).length ?? 0
    );
  });
  public readonly needsAttention = computed(() => needsSessionAttention(this.savedState()));
  public readonly savedTitle = computed(() =>
    this.needsAttention()
      ? 'loc.resonanz.library.attention'
      : isSessionProcessing(this.savedState()) || this.transcribing() || this.capture.busy()
        ? 'loc.resonanz.common.processing'
        : this.session()?.analysis
          ? 'loc.resonanz.capture.finishedEvidence'
          : 'loc.resonanz.capture.saved',
  );
  public readonly pipeline = computed<readonly IPipelineItem[]>(() => {
    const saved = this.session();
    if (!saved) return [];
    const transcription: IProcessingStep = saved.pipeline?.transcription ?? {
      state: this.transcribing() ? 'running' : saved.transcript.length ? 'done' : 'pending',
    };
    const analysis: IProcessingStep = saved.pipeline?.analysis ?? {
      state: saved.summary
        ? 'done'
        : saved.status === 'processing' && saved.transcript.length
          ? 'running'
          : 'pending',
    };
    return [
      {
        id: 'recording',
        label: 'loc.resonanz.capture.saved',
        state: 'done',
        detail: this._intl.t(
          'loc.resonanz.pipeline.audioDetail',
          this._intl.durationLabel(saved.durationMs),
          this._intl.number(saved.audioBytes / 1048576, 1),
        ),
      },
      {
        id: 'transcription',
        label: 'loc.resonanz.session.timestamped',
        state: transcription.state,
        retainProgress: true,
        ...(transcription.progress === undefined ? {} : { progress: transcription.progress }),
        detail: transcription.error
          ? this._intl.message(transcription.error)
          : transcription.state === 'done'
            ? this._intl.t(
                'loc.resonanz.pipeline.searchable',
                this._intl.number(
                  saved.transcript.reduce(
                    (count, segment) =>
                      count + segment.text.trim().split(/\s+/u).filter(Boolean).length,
                    0,
                  ),
                ),
              )
            : transcription.state === 'running'
              ? transcription.progress === undefined
                ? this._intl.t('loc.resonanz.pipeline.transcriptionRunning')
                : this._intl.t(
                    'loc.resonanz.pipeline.transcriptionPercent',
                    this._intl.number(transcription.progress),
                  )
              : this._intl.t('loc.resonanz.session.notCreated'),
      },
      {
        id: 'analysis',
        label: this._intl.t('loc.resonanz.capture.analysisProvider', this.shell.assistantName()),
        state: analysis.state,
        ...(analysis.progress === undefined ? {} : { progress: analysis.progress }),
        detail: analysis.error
          ? this._intl.message(analysis.error)
          : analysis.state === 'done'
            ? 'loc.resonanz.capture.analysisReady'
            : analysis.state === 'running'
              ? 'loc.resonanz.pipeline.analysisRunning'
              : 'loc.resonanz.capture.transcribeWaiting',
      },
    ];
  });
  public readonly closeCommand = command<void>(() => this.close());
  public readonly openSettingsCommand = command<void>(() => this.openSettings());
  public readonly resizeTrayCommand = command<number>((height) => this.resizeTray(height));
  public readonly saveTitleCommand = command<void>(() => void this.saveTitle());
  public readonly markCommand = command<MarkerKind>((kind) => void this.mark(kind));
  public readonly stopCommand = command<void>(() => void this.stop());
  public readonly continueAfterSilenceCommand = command<void>(() =>
    this.capture.continueAfterSilence(),
  );
  public readonly pauseCommand = command<void>(() => void this.capture.pause());
  public readonly resumeCommand = command<void>(() => void this.capture.resume());
  public readonly startRecordingCommand = command<void>(() => void this.capture.startRecording());
  public readonly loadDevicesCommand = command<void>(() => void this.capture.loadDevices());
  public readonly openCommand = command<ICapturePanelOpenRequest>(
    (request) => void this.open(request.id, request.tab),
  );
  public readonly resetCommand = command<void>(() => this.reset());
  public readonly openLibraryCommand = command<void>(() => {
    void this.shell.openLibrary();
    this.close();
  });
  public readonly openVoiceCommand = command<void>(() => {
    void this.shell.openVoice();
    this.close();
  });
  public readonly quitCommand = command<void>(() => void this.quit());
  // #endregion

  public constructor() {
    super();
    effect(() => {
      const id = this.capture.sessionId();
      if (id) {
        this._lastId.set(id);
        void this.load(id);
      }
    });
    this.shell.library.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event.type === 'session.updated' && event.sessionId === this._lastId())
        void this.load(event.sessionId);
    });
  }

  /** Ignores late measurements and pending loads once the panel is gone. */
  public override dispose(): void {
    this._pendingHeight = null;
    this._version++;
    super.dispose();
  }

  /** Stops tray sizing and closes the panel through the shell, hiding the tray window. */
  private close(): void {
    this.stopSizing();
    void this.shell.closeCapture();
  }

  private openSettings(): void {
    this.stopSizing();
    void this.shell.openSettings();
  }

  private resizeTray(height: number): void {
    if (!this.canResize()) return;
    this._pendingHeight = height;
    void this.flushHeight();
  }

  private async saveTitle(): Promise<void> {
    const id = this._lastId();
    const title = this._title().text.trim();
    if (!id || !title || title === this.session()?.title) return;
    try {
      this._session.set(await this._api.request('sessions.update', { sessionId: id, title }));
    } catch (error) {
      this.shell.library.report(error);
    }
  }

  private async mark(kind: MarkerKind): Promise<void> {
    await this.capture.markMoment(kind);
    const id = this.capture.sessionId();
    if (id) await this.load(id);
  }

  private async stop(): Promise<void> {
    await this.saveTitle();
    await this.capture.stop();
    const id = this._lastId();
    if (id) await this.load(id);
  }

  private async open(id: string, tab = 'ring'): Promise<void> {
    this.stopSizing();
    this.shell.nativeTray.set(false);
    await this._api.request('window.show', {});
    await this._router.navigate(['/session', id], { queryParams: { tab } });
    void this.shell.closeCapture();
  }

  private async quit(): Promise<void> {
    await this._api.request('app.quit', {});
  }

  private reset(): void {
    this._version++;
    this._lastId.set(null);
    this._session.set(null);
    this._titleId = null;
    this._title.set({ text: '' });
  }

  private async load(id: string): Promise<void> {
    const version = ++this._version;
    try {
      const session = await this._api.request('sessions.get', { sessionId: id });
      if (version !== this._version) return;
      this._session.set(session);
      if (this._titleId !== id || !this.titleForm.text().dirty())
        this._title.set({ text: session.title });
      this._titleId = id;
    } catch (error) {
      if (version === this._version) this.shell.library.report(error);
    }
  }

  private canResize(): boolean {
    return (
      !this._closing && !this.disposed() && this.shell.nativeTray() && this.shell.capturePanelOpen()
    );
  }

  private stopSizing(): void {
    this._closing = true;
    this._pendingHeight = null;
  }

  private async flushHeight(): Promise<void> {
    if (this._resizing || !this.canResize() || this._pendingHeight === null) return;
    const height = this._pendingHeight;
    this._pendingHeight = null;
    this._resizing = true;
    try {
      await this._api.request('window.tray.resize', { height });
    } catch (error) {
      if (this.canResize()) this.shell.library.report(error);
    } finally {
      this._resizing = false;
      if (this.canResize() && this._pendingHeight !== null) void this.flushHeight();
    }
  }
}
