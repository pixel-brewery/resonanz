// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { KeyActivationDirective } from '../components/key-activation/KeyActivationDirective';
import { RadialTimelineComponent } from '../components/radial-timeline/RadialTimelineComponent';
import { DurationPipe } from '../pipes/DurationPipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SessionViewPresenter } from '../presenters/SessionViewPresenter';
import { VoiceViewPresenter } from '../presenters/VoiceViewPresenter';
// #endregion

/**
 * The voice screen: spoken questions about a session, or the live conversation without one.
 *
 * @remarks
 * It owns its own {@link SessionViewPresenter} for the routed session; that presenter disposes with
 * this component's injector.
 */
@Component({
  selector: 'resonanz-voice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SessionViewPresenter, provideViewPresenter(VoiceViewPresenter)],
  imports: [
    CommandDirective,
    KeyActivationDirective,
    TranslatePipe,
    MessagePipe,
    RouterLink,
    ButtonComponent,
    ChipComponent,
    RadialTimelineComponent,
    DurationPipe,
  ],
  templateUrl: './VoiceView.html',
  styleUrl: './VoiceView.scss',
})
export class VoiceView extends View<VoiceViewPresenter> {}
