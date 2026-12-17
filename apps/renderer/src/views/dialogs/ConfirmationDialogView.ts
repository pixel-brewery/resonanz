// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DialogContentDirective,
  DialogFooterDirective,
  DialogHeaderDirective,
} from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { DialogHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/dialog';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { MessagePipe } from '../../pipes/MessagePipe';
import { TranslatePipe } from '../../pipes/TranslatePipe';
import { ConfirmationDialogViewPresenter } from '../../presenters/dialogs/ConfirmationDialogViewPresenter';
// #endregion

/** An explicit destructive confirmation surface. */
@Component({
  selector: 'resonanz-confirmation-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(ConfirmationDialogViewPresenter)],
  imports: [
    ButtonComponent,
    CommandDirective,
    DialogContentDirective,
    DialogFooterDirective,
    DialogHeaderComponent,
    DialogHeaderDirective,
    MessagePipe,
    TranslatePipe,
  ],
  templateUrl: './ConfirmationDialogView.html',
  styleUrl: './ConfirmationDialogView.scss',
})
export class ConfirmationDialogView extends View<ConfirmationDialogViewPresenter> {}
