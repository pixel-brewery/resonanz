// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { KbdComponent } from '@pixel-brewery/mosaik-elements-angular/components/kbd';
import { SearchBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/search-box';
import {
  SegmentComponent,
  SegmentItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/segment';
import {
  SelectComponent,
  SelectItemComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/select';
import { SliderComponent } from '@pixel-brewery/mosaik-elements-angular/components/slider';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CommandDirective, VIEW_PRESENTER, View } from '@pixel-brewery/presenter-angular';
import { ScrollIntoViewDirective } from '../components/scroll-into-view/ScrollIntoViewDirective';
import { StorageBreakdownComponent } from '../components/storage-breakdown/StorageBreakdownComponent';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SettingsViewPresenter } from '../presenters/SettingsViewPresenter';
import { AssistantLoginView } from './AssistantLoginView';
// #endregion

/** Native Mosaik fields retain one settings owner while sections scroll independently of the rail. */
@Component({
  selector: 'resonanz-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The child AssistantLoginView reaches this page presenter by class.
  providers: [
    SettingsViewPresenter,
    { provide: VIEW_PRESENTER, useExisting: SettingsViewPresenter },
  ],
  imports: [
    CommandDirective,
    MessagePipe,
    TranslatePipe,
    RouterLink,
    FormFieldDirective,
    ButtonComponent,
    IconComponent,
    KbdComponent,
    SearchBoxComponent,
    SegmentComponent,
    SegmentItemComponent,
    SelectComponent,
    SelectItemComponent,
    SliderComponent,
    TextBoxComponent,
    ToggleSwitchComponent,
    AssistantLoginView,
    ScrollIntoViewDirective,
    StorageBreakdownComponent,
  ],
  templateUrl: './SettingsView.html',
  styleUrl: './SettingsView.scss',
})
export class SettingsView extends View<SettingsViewPresenter> {}
