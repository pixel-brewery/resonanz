// #region Imports
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextFormatterDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { PromptBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/prompt-box';
import { SplitComponent } from '@pixel-brewery/mosaik-elements-angular/components/split';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { CommandDirective, View, provideViewPresenter } from '@pixel-brewery/presenter-angular';
import { AnswerGapComponent } from '../components/answer-gap/AnswerGapComponent';
import { EvidenceChipComponent } from '../components/evidence-chip/EvidenceChipComponent';
import { EvidencePanelComponent } from '../components/evidence-panel/EvidencePanelComponent';
import { MarkerComponent } from '../components/marker/MarkerComponent';
import { SegmentedTabsComponent } from '../components/segmented-tabs/SegmentedTabsComponent';
import { SplitLayoutDirective } from '../components/split-layout/SplitLayoutDirective';
import { LocaleNumberPipe } from '../pipes/LocaleNumberPipe';
import { MessagePipe } from '../pipes/MessagePipe';
import { TranslatePipe } from '../pipes/TranslatePipe';
import { SessionQuestionsViewPresenter } from '../presenters/SessionQuestionsViewPresenter';
// #endregion

/** The questions tab: transcript-grounded follow-up questions and their evidence. */
@Component({
  selector: 'resonanz-session-questions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideViewPresenter(SessionQuestionsViewPresenter)],
  imports: [
    CommandDirective,
    LocaleNumberPipe,
    SplitComponent,
    SplitLayoutDirective,
    MessagePipe,
    TranslatePipe,
    RouterLink,
    FormFieldDirective,
    TextFormatterDirective,
    ButtonComponent,
    IconComponent,
    PromptBoxComponent,
    TextComponent,
    EvidenceChipComponent,
    EvidencePanelComponent,
    SegmentedTabsComponent,
    MarkerComponent,
    AnswerGapComponent,
  ],
  templateUrl: './SessionQuestionsView.html',
  styleUrl: './SessionQuestionsView.scss',
})
export class SessionQuestionsView extends View<SessionQuestionsViewPresenter> {}
