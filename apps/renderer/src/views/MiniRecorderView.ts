// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { MiniRecorderComponent } from '../components/mini-recorder/MiniRecorderComponent';
import { UndoShortcutDirective } from '../components/undo-shortcut/UndoShortcutDirective';
import { MiniRecorderViewPresenter } from '../presenters/MiniRecorderViewPresenter';
// #endregion

/** Passive native surface. It has no capture, storage, router or account owner. */
@Component({
  selector: 'resonanz-mini-surface',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(MiniRecorderViewPresenter)],
  imports: [MiniRecorderComponent, UndoShortcutDirective],
  templateUrl: './MiniRecorderView.html',
  styleUrl: './MiniRecorderView.scss',
})
export class MiniRecorderView extends View<MiniRecorderViewPresenter> {}
