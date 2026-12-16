// #region Imports
import { Injectable, inject } from '@angular/core';
import { ViewPresenter, command } from '@pixel-brewery/presenter-angular';
import {
  isUserAssignee,
  type IInsightClaim,
  type IQuestionMessage,
  type ITranscriptEvidence,
} from '@resonanz/contracts';
import { translate } from '@resonanz/intl';
import type { IAnswerGapRelated } from '../components/answer-gap/AnswerGapComponent';
import type { ISegmentedTab } from '../components/segmented-tabs/SegmentedTabsComponent';
import { TranslateFacade } from '../services/TranslateFacade';
import { SessionViewPresenter } from './SessionViewPresenter';
// #endregion

/** Presents the questions tab: the transcript-grounded conversation and its evidence sidebar. */
@Injectable()
export class SessionQuestionsViewPresenter extends ViewPresenter {
  // #region Fields
  private readonly _intl = inject(TranslateFacade);
  public readonly page = inject(SessionViewPresenter);
  public readonly contextTabs: readonly ISegmentedTab[] = [
    { id: 'transcript', label: 'loc.resonanz.question.transcriptOnly' },
    { id: 'transcriptAndMoments', label: 'loc.resonanz.settings.contextMarkers' },
  ];
  public readonly suggestions: readonly string[] = [
    'loc.resonanz.question.whatDecided',
    'loc.resonanz.question.assigned',
    'loc.resonanz.question.openQuestions',
  ];
  public readonly setContextCommand = command<string>((value) =>
    this.page.setContext(value === 'transcript' ? 'transcript' : 'transcriptAndMoments'),
  );
  public readonly submitQuestionCommand = command<string>((text) => void this.submitQuestion(text));
  public readonly askSuggestedCommand = command<string>(
    (text) => void this.page.askSuggested(text),
  );
  public readonly cancelRunCommand = command<void>(() => void this.page.cancelRun());
  public readonly selectEvidenceCommand = command<ITranscriptEvidence>(
    (evidence) => void this.page.selectEvidence(evidence),
  );
  public readonly selectGapRelatedCommand = command<IQuestionMessage>((message) =>
    this.selectGapRelated(message),
  );
  public readonly saveGapCommand = command<IQuestionMessage>(
    (message) => void this.page.saveGap(message),
  );
  public readonly copyCommand = command<string>((text) => void this.page.copy(text));
  public readonly speakCommand = command<string>((text) => void this.page.speak(text));
  public readonly playExcerptCommand = command<ITranscriptEvidence>(
    (evidence) => void this.page.playExcerpt(evidence),
  );
  public readonly openTranscriptCommand = command<void>(() => void this.page.selectTab('analysis'));
  // #endregion

  /** Counts the claims that carry at least one transcript reference. */
  public proofCount(claims: readonly { evidence: readonly unknown[] }[]): number {
    return claims.filter((c) => c.evidence.length > 0).length;
  }

  /** Names a related passage by its containing chapter, falling back to the quote. */
  public relatedTitle(evidence: ITranscriptEvidence): string {
    return (
      this.page
        .chapters()
        .find((chapter) => evidence.atMs >= chapter.startMs && evidence.atMs < chapter.endMs)
        ?.title ?? evidence.quote
    );
  }

  /** Returns the configured name or alias an assignment answer was recognized by. */
  public assignedName(message: IQuestionMessage): string {
    const settings = this.page.library.settings();
    const name = settings.userName?.trim() ?? '';
    const aliases = settings.addressedAs ?? '';
    const question = this.page.questionFor(message);
    const taskQuestions = ['en', 'de'].flatMap((language) => [
      translate(language === 'de' ? 'de' : 'en', 'loc.resonanz.question.myTasks'),
      translate(language === 'de' ? 'de' : 'en', 'loc.resonanz.question.assigned'),
    ]);
    if (!taskQuestions.includes(question)) return '';
    const quotes =
      message.answer?.claims
        .filter(
          (claim) =>
            this.claimKind(claim) === 'task' || isUserAssignee(claim.assignee, name, aliases),
        )
        .flatMap((claim) => claim.evidence.map((evidence) => evidence.quote)) ?? [];
    return (
      [name, ...aliases.split(',')]
        .map((value) => value.trim())
        .filter(Boolean)
        .find((value) => {
          const escaped = value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
          const pattern = new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, 'iu');
          return quotes.some((quote) => pattern.test(quote));
        }) ?? ''
    );
  }

  /** Names the assistant that produced a stored answer. */
  public answerProvider(message: IQuestionMessage): string {
    const provider = 'provider' in message ? message.provider : null;
    return provider === 'claude'
      ? 'Claude Code'
      : provider === 'codex'
        ? 'Codex'
        : this._intl.t('loc.resonanz.settings.assistantLocal');
  }

  /** Chooses the avatar icon of the assistant that produced a stored answer. */
  public answerIcon(message: IQuestionMessage): string {
    const provider = 'provider' in message ? message.provider : null;
    return provider === 'claude' ? 'claude' : provider === 'codex' ? 'openai' : 'assistant';
  }

  /** Classifies an answer claim by the analysis insight that shares its transcript evidence. */
  public claimKind(claim: IInsightClaim): 'decision' | 'task' | 'question' | 'moment' {
    const analysis = this.page.session()?.analysis;
    const ids = new Set(claim.evidence.map((evidence) => evidence.segmentId));
    if (
      analysis?.decisions.some((item) =>
        item.evidence.some((evidence) => ids.has(evidence.segmentId)),
      )
    )
      return 'decision';
    if (
      analysis?.tasks.some((item) => item.evidence.some((evidence) => ids.has(evidence.segmentId)))
    )
      return 'task';
    if (
      analysis?.openQuestions.some((item) =>
        item.evidence.some((evidence) => ids.has(evidence.segmentId)),
      )
    )
      return 'question';
    return 'moment';
  }

  /** Describes what a gap answer reports as not discussed. */
  public gapDescription(message: IQuestionMessage): string {
    return message.answer?.claims.map((claim) => claim.text).join('\n\n') || message.text;
  }

  /** Projects the passage a gap answer relates to, if any. */
  public gapRelated(message: IQuestionMessage): IAnswerGapRelated | null {
    const evidence = message.answer?.related[0];
    return evidence
      ? {
          id: evidence.segmentId,
          title: this.relatedTitle(evidence),
          atMs: evidence.atMs,
          selected: this.page.selectedEvidence()?.segmentId === evidence.segmentId,
        }
      : null;
  }

  /** Submits the composer text and restores it when the request was not admitted. */
  private async submitQuestion(text: string): Promise<void> {
    this.page.setQuestion(text);
    const admitted = await this.page.ask();
    if (!admitted && !this.page.questionForm.text().value().trim()) this.page.setQuestion(text);
  }

  private selectGapRelated(message: IQuestionMessage): void {
    const evidence = message.answer?.related[0];
    if (evidence) void this.page.selectEvidence(evidence);
  }
}
