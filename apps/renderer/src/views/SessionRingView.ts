// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { MarkerLegendComponent } from '../components/marker-legend/MarkerLegendComponent';
import { MarkerComponent } from '../components/marker/MarkerComponent';
import { RadialTimelineComponent } from '../components/radial-timeline/RadialTimelineComponent';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { DurationPipe } from '../pipes/DurationPipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SessionRingViewPresenter } from '../presenters/SessionRingViewPresenter';
// #endregion

/** The session ring tab: the radial timeline, its chapters and the source digest. */
@Component({
  selector: 'resonanz-session-ring',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(SessionRingViewPresenter)],
  imports: [
    CommandDirective,
    SplitComponent,
    SplitLayoutDirective,
    MessagePipe,
    TranslatePipe,
    ButtonComponent,
    DurationPipe,
    RadialTimelineComponent,
    MarkerLegendComponent,
    MarkerComponent,
  ],
  templateUrl: './SessionRingView.html',
  styleUrl: './SessionRingView.scss',
})
export class SessionRingView extends View<SessionRingViewPresenter> {}
