// #region Imports
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { TranscriptPanelComponent } from '../components/transcript-panel/TranscriptPanelComponent';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TextFormatterDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { SessionAnalysisViewPresenter } from '../presenters/SessionAnalysisViewPresenter';
import { DueLabelPipe } from '../pipes/DueLabelPipe';
import { DurationPipe } from '../pipes/DurationPipe';
import { WaveformComponent } from '../components/waveform/WaveformComponent';
import { MarkerLegendComponent } from '../components/marker-legend/MarkerLegendComponent';
import { MarkerComponent } from '../components/marker/MarkerComponent';
import { EvidenceChipComponent } from '../components/evidence-chip/EvidenceChipComponent';
// #endregion

/** The analysis tab: playback, the grounded summary, insight sections and the transcript. */
@Component({
  selector: 'resonanz-session-analysis',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(SessionAnalysisViewPresenter)],
  imports: [
    CommandDirective,
    DueLabelPipe,
    SplitComponent,
    SplitLayoutDirective,
    TranscriptPanelComponent,
    MessagePipe,
    TranslatePipe,
    FormFieldDirective,
    TextFormatterDirective,
    ButtonComponent,
    TextBoxComponent,
    TextComponent,
    DurationPipe,
    WaveformComponent,
    MarkerLegendComponent,
    MarkerComponent,
    EvidenceChipComponent,
  ],
  templateUrl: './SessionAnalysisView.html',
  styleUrl: './SessionAnalysisView.scss',
})
export class SessionAnalysisView extends View<SessionAnalysisViewPresenter> {}
