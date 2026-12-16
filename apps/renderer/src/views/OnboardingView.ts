// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import {
  SegmentComponent,
  SegmentItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/segment';
import {
  SelectComponent,
  SelectItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/select';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CommandDirective, VIEW_PRESENTER, View } from '@pixel-brewery/presenter-angular';
import { LevelMeterComponent } from '../components/level-meter/LevelMeterComponent';
import { SetupStepsComponent } from '../components/setup-steps/SetupStepsComponent';
import { LanguageNamePipe } from '../pipes/LanguageNamePipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { OnboardingViewPresenter } from '../presenters/OnboardingViewPresenter';
import { SettingsViewPresenter } from '../presenters/SettingsViewPresenter';
import { MicrophonePreview } from '../services/MicrophonePreview';
import { AssistantLoginView } from './AssistantLoginView';
// #endregion

/** Three explicit setup steps reuse the actual account, preference and microphone owners. */
@Component({
  selector: 'resonanz-onboarding',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The child AssistantLoginView reaches the shared settings presenter by class.
  providers: [
    MicrophonePreview,
    OnboardingViewPresenter,
    { provide: SettingsViewPresenter, useExisting: OnboardingViewPresenter },
    { provide: VIEW_PRESENTER, useExisting: OnboardingViewPresenter },
  ],
  imports: [
    CommandDirective,
    LanguageNamePipe,
    MessagePipe,
    TranslatePipe,
    RouterLink,
    FormFieldDirective,
    ButtonComponent,
    IconComponent,
    SegmentComponent,
    SegmentItemComponent,
    SelectComponent,
    SelectItemComponent,
    TextBoxComponent,
    ToggleSwitchComponent,
    LevelMeterComponent,
    SetupStepsComponent,
    AssistantLoginView,
  ],
  templateUrl: './OnboardingView.html',
  styleUrl: './OnboardingView.scss',
})
export class OnboardingView extends View<OnboardingViewPresenter> {}
