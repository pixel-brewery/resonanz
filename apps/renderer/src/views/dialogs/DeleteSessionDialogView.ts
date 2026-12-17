// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DialogContentDirective,
  DialogFooterDirective,
  DialogHeaderDirective,
} from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { DialogHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/dialog';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { DurationPipe } from '../../pipes/DurationPipe';
import { LocaleNumberPipe } from '../../pipes/LocaleNumberPipe';
import { TranslatePipe } from '../../pipes/TranslatePipe';
import { DeleteSessionDialogViewPresenter } from '../../presenters/dialogs/DeleteSessionDialogViewPresenter';
// #endregion

/** Confirms the deletion of one local session and lists the content it removes. */
@Component({
  selector: 'resonanz-delete-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(DeleteSessionDialogViewPresenter)],
  imports: [
    ButtonComponent,
    CommandDirective,
    DialogContentDirective,
    DialogFooterDirective,
    DialogHeaderComponent,
    DialogHeaderDirective,
    DurationPipe,
    IconComponent,
    LocaleNumberPipe,
    TranslatePipe,
  ],
  templateUrl: './DeleteSessionDialogView.html',
  styleUrl: './DeleteSessionDialogView.scss',
})
export class DeleteSessionDialogView extends View<DeleteSessionDialogViewPresenter> {}
