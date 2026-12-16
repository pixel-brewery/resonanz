// #region Imports
import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ProgressRingComponent } from '@pixel-brewery/mosaik-elements-angular/components/progress-ring';
import { MiniPlayerComponent } from '../components/mini-player/MiniPlayerComponent';
import { ProcessingStatusComponent } from '../components/processing-status/ProcessingStatusComponent';
import { NotificationBellComponent } from '../components/notification-bell/NotificationBellComponent';
import { DurationPipe } from '../pipes/DurationPipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { StatusBarViewPresenter } from '../presenters/StatusBarViewPresenter';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
// #endregion

/**
 * The window's status bar (Symphony's window status bar): the running capture, the mini player
 * for any playback, today's notifications, the version and the update control. Messages that
 * used to appear as banners above the workspace are reported here.
 *
 * @public
 */
@Component({
  selector: 'resonanz-status-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(StatusBarViewPresenter)],
  imports: [
    CommandDirective,
    ButtonComponent,
    ProgressRingComponent,
    MiniPlayerComponent,
    ProcessingStatusComponent,
    NotificationBellComponent,
    DurationPipe,
    DecimalPipe,
    TranslatePipe,
  ],
  templateUrl: './StatusBarView.html',
  styleUrl: './StatusBarView.scss',
})
export class StatusBarView extends View<StatusBarViewPresenter> {}
