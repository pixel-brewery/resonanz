import type { Signal } from '@angular/core';
import type { IDeleteSessionDetails } from './IDeleteSessionDetails';

/** The local session a deletion dialog describes. */
export interface IDeleteSessionTarget {
  readonly title: string;
  readonly durationMs: number;
  readonly audioBytes: number;
  readonly audioAvailable: boolean;
}

/** Live state and decisions the opening presenter hands to the session deletion dialog. */
export interface IDeleteSessionDialogData {
  readonly session: Signal<IDeleteSessionTarget | null>;
  readonly details: Signal<IDeleteSessionDetails | null>;
  readonly busy: Signal<boolean>;
  readonly confirm: () => void;
  readonly cancel: () => void;
}
