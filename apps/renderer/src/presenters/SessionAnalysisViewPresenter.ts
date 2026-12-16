// #region Imports
import { Injectable, inject } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import type { ITranscriptEvidence } from '@resonanz/contracts';
import type { ITranscriptEntry } from '../components/transcript-panel/TranscriptPanelComponent';
import type { ITimelineMarker } from '../components/visualization/VisualizationModels';
import { SessionViewPresenter } from './SessionViewPresenter';
// #endregion

/** Presents the analysis tab: playback, the grounded summary, insight sections and transcript. */
@Injectable()
export class SessionAnalysisViewPresenter extends ViewPresenter {
  // #region Fields
  public readonly page = inject(SessionViewPresenter);
  public readonly sections = [
    {
      key: 'decisions',
      kind: 'decision',
      label: 'loc.resonanz.marker.decisions',
      empty: 'loc.resonanz.session.noDecisions',
    },
    {
      key: 'tasks',
      kind: 'task',
      label: 'loc.resonanz.marker.tasks',
      empty: 'loc.resonanz.session.noTasks',
    },
    {
      key: 'openQuestions',
      kind: 'question',
      label: 'loc.resonanz.marker.questions',
      empty: 'loc.resonanz.session.noQuestions',
    },
  ] as const;
  public readonly back15Command = command<void>(
    () => void this.page.seek(this.page.positionMs() - 15000),
  );
  public readonly forward15Command = command<void>(
    () => void this.page.seek(this.page.positionMs() + 15000),
  );
  public readonly togglePlaybackCommand = command<void>(() => void this.page.togglePlayback());
  public readonly seekCommand = command<number>((atMs) => void this.page.seek(atMs));
  public readonly selectMarkerCommand = command<ITimelineMarker>(
    (marker) => void this.page.selectMarker(marker),
  );
  public readonly analyzeCommand = command<void>(() => void this.page.analyze());
  public readonly selectEvidenceCommand = command<ITranscriptEvidence>(
    (evidence) => void this.page.selectEvidence(evidence),
  );
  public readonly speakCommand = command<string>((text) => void this.page.speak(text));
  public readonly setTranscriptSearchCommand = command<string>((query) =>
    this.page.setTranscriptSearch(query),
  );
  public readonly selectTranscriptCommand = command<ITranscriptEntry>(
    (entry) => void this.page.selectTranscript(entry),
  );
  public readonly beginTranscriptEditCommand = command<void>(() => this.page.beginTranscriptEdit());
  public readonly transcribeCommand = command<void>(() => void this.page.transcribe());
  public readonly saveTranscriptCommand = command<void>(() => void this.page.saveTranscript());
  public readonly cancelTranscriptEditCommand = command<void>(() =>
    this.page.cancelTranscriptEdit(),
  );
  // #endregion
}
