import type { Signal } from '@angular/core';

/** Live content, progress and decisions the opening presenter hands to a confirmation dialog. */
export interface IConfirmationDialogData {
  readonly title: string;
  readonly description: string;
  readonly details: Signal<readonly string[]>;
  readonly warning: string;
  readonly confirmLabel: string;
  readonly confirmTestId: string;
  readonly blockedReason: Signal<string>;
  readonly busy: Signal<boolean>;
  readonly confirm: () => void;
  readonly cancel: () => void;
}
