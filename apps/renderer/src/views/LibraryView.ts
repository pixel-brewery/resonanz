// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { MessageComponent } from '@pixel-brewery/mosaik-elements-angular/components/message';
import { SearchBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/search-box';
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-button';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { ResonanzGlyphComponent } from '../components/glyph/ResonanzGlyphComponent';
import { SegmentedTabsComponent } from '../components/segmented-tabs/SegmentedTabsComponent';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { InsightStatisticsComponent } from '../components/statistics/InsightStatisticsComponent';
import { TaskRowComponent } from '../components/task-row/TaskRowComponent';
import { ToggleSyncDirective } from '../components/toggle-sync/ToggleSyncDirective';
import { TopicThreadsComponent } from '../components/topic-threads/TopicThreadsComponent';
import { WaveformComponent } from '../components/waveform/WaveformComponent';
import { WeekLandscapeComponent } from '../components/week-landscape/WeekLandscapeComponent';
import { WindowToolbarDirective } from '../components/window-toolbar/WindowToolbarDirective';
import { DueLabelPipe } from '../pipes/DueLabelPipe';
import { DurationLabelPipe } from '../pipes/DurationLabelPipe';
import { DurationPipe } from '../pipes/DurationPipe';
import { LanguageNamePipe } from '../pipes/LanguageNamePipe';
import { LocaleDatePipe } from '../pipes/LocaleDatePipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { LibraryViewPresenter } from '../presenters/LibraryViewPresenter';
// #endregion

/** Displays real recordings, their collections and first-use capture actions. */
@Component({
  selector: 'resonanz-library',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(LibraryViewPresenter)],
  imports: [
    CommandDirective,
    TaskRowComponent,
    MessageComponent,
    MessagePipe,
    TranslatePipe,
    TopicThreadsComponent,
    LocaleDatePipe,
    DueLabelPipe,
    DurationLabelPipe,
    LanguageNamePipe,
    ResonanzGlyphComponent,
    WaveformComponent,
    InsightStatisticsComponent,
    SegmentedTabsComponent,
    WeekLandscapeComponent,
    RouterLink,
    FormFieldDirective,
    ButtonComponent,
    ToggleButtonComponent,
    ToggleSyncDirective,
    SearchBoxComponent,
    TextBoxComponent,
    DurationPipe,
    WindowToolbarDirective,
    SplitComponent,
    SplitLayoutDirective,
  ],
  templateUrl: './LibraryView.html',
  styleUrl: './LibraryView.scss',
})
export class LibraryView extends View<LibraryViewPresenter> {}
