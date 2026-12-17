// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { PipelineStepsComponent } from '../components/pipeline-steps/PipelineStepsComponent';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { TranscriptPanelComponent } from '../components/transcript-panel/TranscriptPanelComponent';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SessionRecoveryViewPresenter } from '../presenters/SessionRecoveryViewPresenter';
// #endregion

/** Recovery preserves usable source audio/text and offers explicit, account-scoped next actions. */
@Component({
  selector: 'resonanz-session-recovery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(SessionRecoveryViewPresenter)],
  imports: [
    CommandDirective,
    SplitComponent,
    SplitLayoutDirective,
    RouterLink,
    ButtonComponent,
    IconComponent,
    TranslatePipe,
    MessagePipe,
    PipelineStepsComponent,
    TranscriptPanelComponent,
  ],
  templateUrl: './SessionRecoveryView.html',
  styleUrl: './SessionRecoveryView.scss',
})
export class SessionRecoveryView extends View<SessionRecoveryViewPresenter> {}
