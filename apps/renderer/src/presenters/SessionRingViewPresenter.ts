// #region Imports
import { Injectable, computed, inject } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import type { ITranscriptEvidence } from '@resonanz/contracts';
import {
  chapterColors,
  markerLabels,
  type ITimelineChapter,
  type ITimelineMarker,
} from '../components/visualization/VisualizationModels';
import { TranslateFacade } from '../services/TranslateFacade';
import { SessionViewPresenter } from './SessionViewPresenter';
// #endregion

/** Presents the session ring: chapters, markers, the digest and the overview's next actions. */
@Injectable()
export class SessionRingViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _intl = inject(TranslateFacade);
  public readonly page = inject(SessionViewPresenter);
  public readonly chapterColors = chapterColors;
  public readonly markerLabels = markerLabels;
  public readonly savedAnalysisProvider = computed(() => {
    switch (this.page.session()?.analysis?.provider) {
      case 'claude':
        return 'Claude Code';
      case 'codex':
        return 'Codex';
      case 'opencode':
        return 'OpenCode';
      default:
        return null;
    }
  });
  public readonly focusedChapterId = computed(() => {
    const chapter = this.page.selectedChapter();
    if (chapter) return chapter.id;
    const marker = this.page.selectedMarker();
    return marker
      ? (this.page
          .chapters()
          .find((item) => marker.atMs >= item.startMs && marker.atMs < item.endMs)?.id ?? null)
      : null;
  });
  public readonly chapterCounts = computed(() => {
    const details = this.page.selectedChapterDetails();
    if (!details) return '';
    return [
      details.decisions > 0
        ? this._intl.t(
            details.decisions === 1
              ? 'loc.resonanz.marker.decisionCountSingular'
              : 'loc.resonanz.marker.decisionCount',
            details.decisions,
          )
        : null,
      details.tasks > 0
        ? this._intl.t(
            details.tasks === 1
              ? 'loc.resonanz.marker.taskCountSingular'
              : 'loc.resonanz.marker.taskCount',
            details.tasks,
          )
        : null,
      details.questions > 0
        ? this._intl.t(
            details.questions === 1
              ? 'loc.resonanz.marker.questionCountSingular'
              : 'loc.resonanz.marker.questionCount',
            details.questions,
          )
        : null,
    ]
      .filter(Boolean)
      .join(' · ');
  });
  public readonly selectChapterCommand = command<ITimelineChapter>(
    (chapter) => void this.page.selectChapter(chapter),
  );
  public readonly selectMarkerCommand = command<ITimelineMarker>(
    (marker) => void this.page.selectMarker(marker),
  );
  public readonly togglePlaybackCommand = command<void>(() => void this.page.togglePlayback());
  public readonly toggleDigestCommand = command<void>(() => void this.page.toggleDigest());
  public readonly playExcerptCommand = command<ITranscriptEvidence>(
    (evidence) => void this.page.playExcerpt(evidence),
  );
  /** Moves to the chapter start, then toggles playback there. */
  public readonly playChapterCommand = command<ITimelineChapter>((chapter) => {
    void this.page.seek(chapter.startMs);
    void this.page.togglePlayback();
  });
  public readonly analyzeCommand = command<void>(() => void this.page.analyze());
  public readonly openTranscriptCommand = command<void>(() => void this.page.selectTab('analysis'));
  public readonly transcribeCommand = command<void>(() => void this.page.transcribe());
  public readonly cancelRunCommand = command<void>(() => void this.page.cancelRun());
  // #endregion
}
