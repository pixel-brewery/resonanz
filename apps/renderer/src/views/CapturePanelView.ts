// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ProgressRingComponent } from '@pixel-brewery/mosaik-elements-angular/components/progress-ring';
import {
  SelectComponent,
  SelectItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/select';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { ResonanzGlyphComponent } from '../components/glyph/ResonanzGlyphComponent';
import { IntrinsicHeightDirective } from '../components/intrinsic-height/IntrinsicHeightDirective';
import { LevelMeterComponent } from '../components/level-meter/LevelMeterComponent';
import { MarkerComponent } from '../components/marker/MarkerComponent';
import { ModalFocusDirective } from '../components/modal/ModalFocusDirective';
import { PipelineStepsComponent } from '../components/pipeline-steps/PipelineStepsComponent';
import { SilenceReminderComponent } from '../components/silence-reminder/SilenceReminderComponent';
import { InsightStatisticsComponent } from '../components/statistics/InsightStatisticsComponent';
import { WaveformComponent } from '../components/waveform/WaveformComponent';
import { DurationPipe } from '../pipes/DurationPipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { CapturePanelViewPresenter } from '../presenters/CapturePanelViewPresenter';
// #endregion

/**
 * The tray's real capture controls share the existing single media owner.
 *
 * @remarks
 * Rendered inline by the shell while the capture panel is open (not as a Mosaik dialog): its
 * intrinsic height drives the native tray window size. Closing goes through the shell store.
 */
@Component({
  selector: 'resonanz-capture-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(CapturePanelViewPresenter)],
  imports: [
    CommandDirective,
    TranslatePipe,
    MessagePipe,
    SilenceReminderComponent,
    ProgressRingComponent,
    PipelineStepsComponent,
    ModalFocusDirective,
    IntrinsicHeightDirective,
    FormFieldDirective,
    ButtonComponent,
    SelectComponent,
    SelectItemComponent,
    TextBoxComponent,
    ToggleSwitchComponent,
    DurationPipe,
    ResonanzGlyphComponent,
    MarkerComponent,
    LevelMeterComponent,
    InsightStatisticsComponent,
    WaveformComponent,
  ],
  templateUrl: './CapturePanelView.html',
  styleUrl: './CapturePanelView.scss',
})
export class CapturePanelView extends View<CapturePanelViewPresenter> {}
