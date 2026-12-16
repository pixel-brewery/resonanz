// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ToggleButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-button';
import {
  SelectComponent,
  SelectItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/select';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { CommandDirective, VIEW_PRESENTER, View } from '@pixel-brewery/presenter-angular';
import { DetailsCloseDirective } from '../components/details-close/DetailsCloseDirective';
import { ProcessingStatusComponent } from '../components/processing-status/ProcessingStatusComponent';
import { SegmentedTabsComponent } from '../components/segmented-tabs/SegmentedTabsComponent';
import { ToggleSyncDirective } from '../components/toggle-sync/ToggleSyncDirective';
import { WindowToolbarDirective } from '../components/window-toolbar/WindowToolbarDirective';
import { DurationPipe } from '../pipes/DurationPipe';
import { LocaleDatePipe } from '../pipes/LocaleDatePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SessionViewPresenter } from '../presenters/SessionViewPresenter';
import { SessionAnalysisView } from './SessionAnalysisView';
import { SessionQuestionsView } from './SessionQuestionsView';
import { SessionRecoveryView } from './SessionRecoveryView';
import { SessionRingView } from './SessionRingView';
// #endregion

/**
 * Hosts one session lifecycle across the independently rendered tab views, which reach the page
 * presenter by class.
 */
@Component({
  selector: 'resonanz-session',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SessionViewPresenter, { provide: VIEW_PRESENTER, useExisting: SessionViewPresenter }],
  imports: [
    CommandDirective,
    DetailsCloseDirective,
    ToggleSyncDirective,
    SessionRecoveryView,
    TranslatePipe,
    LocaleDatePipe,
    RouterLink,
    FormFieldDirective,
    ButtonComponent,
    ToggleButtonComponent,
    SelectComponent,
    SelectItemComponent,
    TextBoxComponent,
    DurationPipe,
    SegmentedTabsComponent,
    SessionRingView,
    SessionAnalysisView,
    SessionQuestionsView,
    WindowToolbarDirective,
    ProcessingStatusComponent,
  ],
  templateUrl: './SessionView.html',
  styleUrl: './SessionView.scss',
})
export class SessionView extends View<SessionViewPresenter> {}
