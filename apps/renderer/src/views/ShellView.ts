// #region Imports
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { ResonanzGlyphComponent } from '../components/glyph/ResonanzGlyphComponent';
import { CaptureUndoDirective } from '../components/mini-recorder/CaptureUndoDirective';
import { SilenceReminderComponent } from '../components/silence-reminder/SilenceReminderComponent';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { ShellViewPresenter } from '../presenters/ShellViewPresenter';
import { CapturePanelView } from './CapturePanelView';
import { StatusBarView } from './StatusBarView';
// #endregion

@Component({
  selector: 'resonanz-shell',
  hostDirectives: [CaptureUndoDirective],
  host: { '[class.tray-mode]': 'presenter.shell.nativeTray()' },
  providers: [provideViewPresenter(ShellViewPresenter)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommandDirective,
    NgTemplateOutlet,
    SplitComponent,
    SplitLayoutDirective,
    StatusBarView,
    SilenceReminderComponent,
    TranslatePipe,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    ResonanzGlyphComponent,
    CapturePanelView,
    RouterOutlet,
    FormFieldDirective,
    ButtonComponent,
    TextBoxComponent,
  ],
  templateUrl: './ShellView.html',
  styleUrl: './ShellView.scss',
})
export class ShellView extends View<ShellViewPresenter> {}
