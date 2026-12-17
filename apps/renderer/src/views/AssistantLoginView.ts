// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { PasswordBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/password-box';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { AssistantLoginViewPresenter } from '../presenters/AssistantLoginViewPresenter';
// #endregion

/** Shared account challenge view for Settings and setup; its parent owns the native operation. */
@Component({
  selector: 'resonanz-assistant-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(AssistantLoginViewPresenter)],
  imports: [
    CommandDirective,
    MessagePipe,
    TranslatePipe,
    FormFieldDirective,
    TypographyDirective,
    ButtonComponent,
    CardComponent,
    PasswordBoxComponent,
    TextComponent,
    TextBoxComponent,
  ],
  templateUrl: './AssistantLoginView.html',
  styleUrl: './AssistantLoginView.scss',
})
export class AssistantLoginView extends View<AssistantLoginViewPresenter> {}
