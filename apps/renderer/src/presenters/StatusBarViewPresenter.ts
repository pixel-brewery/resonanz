// #region Imports
import { Injectable, effect, inject, untracked } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import { NotificationHistory } from '../services/NotificationHistory';
import { PlaybackStore } from '../services/PlaybackStore';
import { ShellStore } from '../services/ShellStore';
import { UpdateStore } from '../services/UpdateStore';
// #endregion

/** Presents active capture, playback, processing, notifications and updates in the status bar. */
@Injectable()
export class StatusBarViewPresenter extends ViewPresenter {
  // #region Fields
  public readonly shell = inject(ShellStore);
  public readonly capture = this.shell.capture;
  public readonly playback = inject(PlaybackStore);
  public readonly updates = inject(UpdateStore);
  public readonly notifications = inject(NotificationHistory);
  public readonly openCaptureCommand = command<void>(() => this.shell.openCapture());
  public readonly openLibraryCommand = command<void>(() => void this.shell.openLibrary());
  public readonly openProcessingCommand = command<string>(
    (sessionId) => void this.shell.openProcessing(sessionId),
  );
  public readonly interruptCommand = command<void>(() => void this.capture.interrupt());
  public readonly muteMicrophoneCommand = command<void>(() => void this.capture.muteMicrophone());
  public readonly resumeCommand = command<void>(() => void this.capture.resume());
  public readonly pauseCommand = command<void>(() => void this.capture.pause());
  public readonly stopCommand = command<void>(() => void this.capture.stop());
  public readonly togglePlaybackCommand = command<void>(() => void this.playback.toggle());
  public readonly stopPlaybackCommand = command<void>(() => this.playback.stop());
  public readonly openPlaybackCommand = command<void>(() => void this.playback.open());
  public readonly pruneNotificationsCommand = command<void>(() => this.notifications.prune());
  public readonly markAllReadCommand = command<void>(() => this.notifications.markAllAsRead());
  public readonly clearReadCommand = command<void>(() => this.notifications.clearRead());
  public readonly downloadUpdateCommand = command<void>(() => void this.updates.download());
  public readonly installUpdateCommand = command<void>(() => void this.updates.install());
  // #endregion

  public constructor() {
    super();
    // Update notices are worded in the interface language, which the loaded settings select.
    effect(() => {
      if (!this.shell.library.loading()) untracked(() => void this.updates.initialize());
    });
  }
}
